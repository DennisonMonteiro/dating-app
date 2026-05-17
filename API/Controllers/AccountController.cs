using System.Security.Cryptography;
using System.Text;
using API.Data;
using API.DTOs.Account;
using API.Entities;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class AccountController(AppDbContext appDbContext) : BaseApiController
{
    [HttpPost("register")]
    public async Task<ActionResult<AppUser>> Register([FromBody] CreateAccountRequest request)
    {
        using var hmac = new HMACSHA512();

        var user = new AppUser()
        {
            DisplayName = request.displayName,
            Email = request.email,
            PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(request.password)),
            PasswordSalt = hmac.Key
        };

        await appDbContext.Users.AddAsync(user);
        await appDbContext.SaveChangesAsync();

        return user;
    }
}