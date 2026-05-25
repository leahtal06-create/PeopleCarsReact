using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PeopleCarsReact.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdateNameHere : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "personId",
                table: "Cars",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Cars_personId",
                table: "Cars",
                column: "personId");

            migrationBuilder.AddForeignKey(
                name: "FK_Cars_People_personId",
                table: "Cars",
                column: "personId",
                principalTable: "People",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Cars_People_personId",
                table: "Cars");

            migrationBuilder.DropIndex(
                name: "IX_Cars_personId",
                table: "Cars");

            migrationBuilder.DropColumn(
                name: "personId",
                table: "Cars");
        }
    }
}
