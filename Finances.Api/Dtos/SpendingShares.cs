namespace Finances.Api.Dtos;

public record SpendingShares(
    float Groceries,
    float DiningAndDrinks,
    float TransportAndCar,
    float Shopping,
    float BillsAndServices,
    float HealthAndPersonalCare,
    float Entertainment,
    float Travel,
    float Other
)
{
    public float[] ToArray() =>
    [
        Groceries, DiningAndDrinks, TransportAndCar, Shopping, BillsAndServices,
        HealthAndPersonalCare, Entertainment, Travel, Other
    ];
}