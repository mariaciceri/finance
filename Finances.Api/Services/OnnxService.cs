using Finances.Api.Dtos;
using Finances.Api.Repository;
using Microsoft.ML.OnnxRuntime;
using Microsoft.ML.OnnxRuntime.Tensors;
using static Finances.Api.Mapper.MappingFunctions;

namespace Finances.Api.Services;

public class OnnxService(IExpensesRepository repository)
{
    private readonly IExpensesRepository _repository = repository;
    private readonly int _undeterminedId = 5;
    
    public async Task<MonthlyProfileInfo> GetProfile(string userId)
    {
        var today = DateTime.UtcNow;
        var thisMonthStart = new DateTime(today.Year, today.Month, 1);
        var from = thisMonthStart.AddMonths(-1);
        var to = thisMonthStart.AddDays(-1);

        var month = DateOnly.FromDateTime(from);

        var saved = await _repository.GetProfile(userId, month);
        if (saved is not null) 
            return new MonthlyProfileInfo(saved.ProfileId, saved.Profile!.Name);

        var profileId = await Predict(userId, from, to);
        if (profileId == _undeterminedId)
            return new MonthlyProfileInfo(profileId, "To be determined");
        
        var monthlyProfile = await _repository.SaveUserProfile(userId, profileId, month);
        return monthlyProfile;
    }
    
    private async Task<int> Predict(string userId, DateTime from, DateTime to)
    {
        var expenses = await GetUserExpenses(userId, from, to);
        if (expenses.Count == 0) return _undeterminedId;
        
        var inputData = PrepareDataForClassificationModel(expenses);

        var modelPath = Path.Combine(AppContext.BaseDirectory, "MLModel", "profile.onnx");
        using var session = new InferenceSession(modelPath);
        
        var tensor = new DenseTensor<float>(inputData.ToArray(), [1, 9]);
        string inputName = session.InputMetadata.Keys.First();
        
        var inputs = new[]
        {
            NamedOnnxValue.CreateFromTensor(
                inputName,
                tensor)
        };

        using var results = session.Run(inputs);
        var output = results.First()
            .AsTensor<long>();
        int groupId = (int)output[0];
        
        return groupId;
    }

    private async Task<List<ClassificationResponse>> GetUserExpenses(string userId, DateTime from, DateTime to)
    {
        var expenses = await _repository.GetExpenses(userId, from, to);
        var response = expenses.Select(MapToClassificationResponse).ToList();
        return response;
    }

    private static SpendingShares PrepareDataForClassificationModel(List<ClassificationResponse> listOfExpenses)
    {
        decimal totalMoneySpent = listOfExpenses.Sum(e => e.Amount);

        var totals = listOfExpenses
            .GroupBy(e => e.CategoryName)
            .ToDictionary(
                g => g.Key,
                g => g.Sum(e => e.Amount)
            );

        float Share(string group) =>
            totalMoneySpent == 0 || !totals.TryGetValue(group, out var sum)
                ? 0f
                : (float)(sum / totalMoneySpent);

        return new SpendingShares(
            Groceries: Share("Groceries"),
            DiningAndDrinks: Share("Dining and drinks"),
            TransportAndCar: Share("Transport and car"),
            Shopping: Share("Shopping"),
            BillsAndServices: Share("Bills and services"),
            HealthAndPersonalCare: Share("Health and personal care"),
            Entertainment: Share("Entertainment"),
            Travel: Share("Travel"),
            Other: Share("Other")
        );
    }
}