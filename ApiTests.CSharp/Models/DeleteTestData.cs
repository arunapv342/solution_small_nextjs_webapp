namespace ApiTests.CSharp.Models;

public class DeleteTestData
{
    public int DeleteValidDataId { get; set; }

    public int DeleteInvalidDataId { get; set; }

    public List<int> DeleteMultipleDataIds { get; set; } = [];
}