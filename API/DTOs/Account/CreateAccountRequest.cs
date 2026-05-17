namespace API.DTOs.Account;

public record CreateAccountRequest(string email, string displayName, string password);
