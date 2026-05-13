using System.Net;
using System.Net.Http.Json;
using ApiTests.CSharp.Models;
using FluentAssertions;

namespace ApiTests.CSharp.Tests;

public class GetImageTests
{
    private readonly HttpClient _httpClient;

    public GetImageTests()
    {
        _httpClient = new HttpClient
        {
            BaseAddress = new Uri("http://localhost:3000")
        };
    }

    [Fact]
    public async Task Positive_Should_Return_Images_List()
    {
        // Act
        var response =
            await _httpClient.GetAsync("/api/images");

        // Validate status
        response.StatusCode.Should()
            .Be(HttpStatusCode.OK);

        // Validate content type
        response.Content.Headers.ContentType!
            .MediaType!
            .Should()
            .Contain("application/json");

        // Parse response
        var body =
            await response.Content
                .ReadFromJsonAsync<List<GetImageResponse>>();

        // Validate response
        body.Should().NotBeNull();

        if (body!.Count == 0)
        {
            Console.WriteLine(
                "Zero items present in response");
        }
        else
        {
            Console.WriteLine(
                $"{body.Count} items present in response");
        }
    }

    [Fact]
    public async Task Validate_Image_Object_Schema()
    {
        // Act
        var response =
            await _httpClient.GetAsync("/api/images");

        // Validate status
        response.StatusCode.Should()
            .Be(HttpStatusCode.OK);

        // Parse response
        var body =
            await response.Content
                .ReadFromJsonAsync<List<GetImageResponse>>();

        // Validate array
        body.Should().NotBeNull();
        body.Should().BeOfType<List<GetImageResponse>>();

        // Validate array not empty
        body!.Count.Should().BeGreaterThan(0);

        var image = body[0];

        // Schema validation
        image.Should().NotBeNull();

        image.Id.Should().NotBeNullOrEmpty();
        image.Title.Should().NotBeNullOrEmpty();
        image.Image.Should().NotBeNullOrEmpty();

        image.Keywords.Should().NotBeNull();
        image.Keywords.Should()
            .BeAssignableTo<List<string>>();

        // Type validation
        image.Id.Should().BeOfType<string>();
        image.Title.Should().BeOfType<string>();
        image.Image.Should().BeOfType<string>();
    }
}