using System.Net;
using System.Text.Json;
using ApiTests.CSharp.Models;
using FluentAssertions;

namespace ApiTests.CSharp.Tests;

public class DeleteImageTests
{
    private readonly HttpClient _httpClient;
    private readonly TestData _testData;

    public DeleteImageTests()
    {
        _httpClient = new HttpClient
        {
            BaseAddress = new Uri("http://localhost:3000")
        };

        // Load test data
        var json = File.ReadAllText("test-data.json");

        _testData = JsonSerializer.Deserialize<TestData>(
            json,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            })!;
    }

    [Fact]
    public async Task Positive_Delete_Single_Image_By_Valid_Id()
    {
        // Arrange
        int id = _testData.DeleteValidDataId;

        // Act
        var response =
            await _httpClient.DeleteAsync(
                $"/api/images?id={id}");

        // Assert status
        response.StatusCode.Should()
            .Be(HttpStatusCode.OK);

        // Response body
        var responseBody =
            await response.Content.ReadAsStringAsync();

        Console.WriteLine(responseBody);

        // Optional assertions
        // responseBody.Should().Contain("deleted");
        // responseBody.Should().Contain("success");
    }

    [Fact]
    public async Task Negative_Delete_Image_By_Invalid_Id()
    {
        // Arrange
        int id = _testData.DeleteInvalidDataId;

        // Act
        var response =
            await _httpClient.DeleteAsync(
                $"/api/images?id={id}");

        // Assert status
        response.StatusCode.Should()
            .Be(HttpStatusCode.NotFound);

        // Response text
        var responseText = response.ReasonPhrase;

        Console.WriteLine(responseText);

        // Assert not found
        responseText!
            .Should()
            .MatchRegex("Not Found");
    }

    [Fact]
    public async Task Positive_Delete_Multiple_Images_By_Ids()
    {
        // Arrange
        var ids = _testData.DeleteMultipleDataIds;

        // Act + Assert
        foreach (var id in ids)
        {
            var response =
                await _httpClient.DeleteAsync(
                    $"/api/images?id={id}");

            response.StatusCode.Should()
                .Be(HttpStatusCode.OK);

            var body =
                await response.Content.ReadAsStringAsync();

            Console.WriteLine(
                $"Deleted {id}: {body}");
        }
    }
}