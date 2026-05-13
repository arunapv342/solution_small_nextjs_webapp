using System.Net.Http.Json;

namespace ApiTests.CSharp.Endpoints;

public class ImagesApi
{
    private readonly HttpClient _httpClient;

    public ImagesApi(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<HttpResponseMessage> GetImages()
    {
        return await _httpClient.GetAsync("/images");
    }

    public async Task<HttpResponseMessage> CreateImage(object payload)
    {
        return await _httpClient.PostAsJsonAsync("/images", payload);
    }

    public async Task<HttpResponseMessage> DeleteImage(int id)
    {
        return await _httpClient.DeleteAsync($"/images/{id}");
    }
}