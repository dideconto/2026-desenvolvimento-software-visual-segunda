using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AcessoTotal", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.MapGet("/", () => "Teste da API de Revisão!");

app.MapGet("/api/livro/listar", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Livros.ToList());
});

app.MapGet("/api/livro/buscar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro is null)
    {
        return Results.NotFound("Livro não encontrado");
    }
    return Results.Ok(livro);
});

app.MapPost("/api/livro/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Livro livro) =>
{
    ctx.Livros.Add(livro);
    ctx.SaveChanges();
    return Results.Created("", livro);
});

app.MapDelete("/api/livro/deletar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro is null)
    {
        return Results.NotFound("Livro não encontrado");
    }
    ctx.Livros.Remove(livro);
    ctx.SaveChanges();
    return Results.Ok(livro);
});

app.MapPut("/api/livro/alterar/{id}", (
    [FromServices] AppDataContext ctx,
    [FromRoute] int id,
    [FromBody] Livro livroAlterado) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro is null)
    {
        return Results.NotFound("Livro não encontrado");
    }

    livro.Nome = livroAlterado.Nome;
    livro.Autor = livroAlterado.Autor;

    ctx.Livros.Update(livro);
    ctx.SaveChanges();
    return Results.Ok(livro);
});


app.UseCors("AcessoTotal");

app.Run();
