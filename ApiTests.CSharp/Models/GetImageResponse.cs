namespace ApiTests.CSharp.Models;

public class GetImageResponse
{
    public string Id { get; set; } = "";

    public string Title { get; set; } = "";

    public string Image { get; set; } = "";

    public List<string> Keywords { get; set; } = [];

    public DateTime UploadDate { get; set; }
}