using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Finances.Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateDbForReport : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_MonthlyProfile_AppUsers_AppUserId",
                table: "MonthlyProfile");

            migrationBuilder.DropForeignKey(
                name: "FK_MonthlyProfile_Profile_ProfileId",
                table: "MonthlyProfile");

            migrationBuilder.DropPrimaryKey(
                name: "PK_MonthlyProfile",
                table: "MonthlyProfile");

            migrationBuilder.RenameTable(
                name: "MonthlyProfile",
                newName: "MonthlyProfiles");

            migrationBuilder.RenameIndex(
                name: "IX_MonthlyProfile_ProfileId",
                table: "MonthlyProfiles",
                newName: "IX_MonthlyProfiles_ProfileId");

            migrationBuilder.RenameIndex(
                name: "IX_MonthlyProfile_AppUserId_Month",
                table: "MonthlyProfiles",
                newName: "IX_MonthlyProfiles_AppUserId_Month");

            migrationBuilder.AddPrimaryKey(
                name: "PK_MonthlyProfiles",
                table: "MonthlyProfiles",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_MonthlyProfiles_AppUsers_AppUserId",
                table: "MonthlyProfiles",
                column: "AppUserId",
                principalTable: "AppUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_MonthlyProfiles_Profile_ProfileId",
                table: "MonthlyProfiles",
                column: "ProfileId",
                principalTable: "Profile",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_MonthlyProfiles_AppUsers_AppUserId",
                table: "MonthlyProfiles");

            migrationBuilder.DropForeignKey(
                name: "FK_MonthlyProfiles_Profile_ProfileId",
                table: "MonthlyProfiles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_MonthlyProfiles",
                table: "MonthlyProfiles");

            migrationBuilder.RenameTable(
                name: "MonthlyProfiles",
                newName: "MonthlyProfile");

            migrationBuilder.RenameIndex(
                name: "IX_MonthlyProfiles_ProfileId",
                table: "MonthlyProfile",
                newName: "IX_MonthlyProfile_ProfileId");

            migrationBuilder.RenameIndex(
                name: "IX_MonthlyProfiles_AppUserId_Month",
                table: "MonthlyProfile",
                newName: "IX_MonthlyProfile_AppUserId_Month");

            migrationBuilder.AddPrimaryKey(
                name: "PK_MonthlyProfile",
                table: "MonthlyProfile",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_MonthlyProfile_AppUsers_AppUserId",
                table: "MonthlyProfile",
                column: "AppUserId",
                principalTable: "AppUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_MonthlyProfile_Profile_ProfileId",
                table: "MonthlyProfile",
                column: "ProfileId",
                principalTable: "Profile",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
