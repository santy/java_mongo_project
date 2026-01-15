package com.example.usersapi;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import org.bson.Document;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.ArrayList;
import java.util.List;

public class Main {
    private static MongoCollection<Document> usersCollection;

    public static void main(String[] args) throws IOException {
        // Conectar a MongoDB
        String mongoUri = System.getenv("SPRING_DATA_MONGODB_URI");
        if (mongoUri == null) {
            mongoUri = "mongodb://localhost:27017/traveltogether";
        }
        
        MongoClient mongoClient = MongoClients.create(mongoUri);
        MongoDatabase database = mongoClient.getDatabase("traveltogether");
        usersCollection = database.getCollection("Usuario");

        // Crear servidor HTTP
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/api/users", new UsersHandler());
        server.createContext("/api/users/web", new UsersWebHandler());
        server.setExecutor(null);
        server.start();
        
        System.out.println("Servidor iniciado en puerto 8080");
    }

    static class UsersHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("GET".equals(exchange.getRequestMethod())) {
                List<Document> users = new ArrayList<>();
                usersCollection.find().into(users);
                
                StringBuilder json = new StringBuilder("[");
                for (int i = 0; i < users.size(); i++) {
                    Document user = users.get(i);
                    json.append("{\"id\":\"").append(user.get("_id").toString())
                        .append("\",\"alias\":\"").append(user.getString("alias"))
                        .append("\",\"nombre\":\"").append(user.getString("nombre"))
                        .append("\",\"correo\":\"").append(user.getString("correo")).append("\"}");
                    if (i < users.size() - 1) json.append(",");
                }
                json.append("]");
                
                byte[] response = json.toString().getBytes();
                exchange.getResponseHeaders().set("Content-Type", "application/json");
                exchange.sendResponseHeaders(200, response.length);
                OutputStream os = exchange.getResponseBody();
                os.write(response);
                os.close();
            }
        }
    }

    static class UsersWebHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("GET".equals(exchange.getRequestMethod())) {
                List<Document> users = new ArrayList<>();
                usersCollection.find().into(users);
                
                StringBuilder html = new StringBuilder();
                html.append("<!DOCTYPE html>")
                    .append("<html><head><title>Lista de Usuarios</title>")
                    .append("<style>body{font-family:Arial;margin:40px;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #ddd;padding:12px;text-align:left;}th{background-color:#f2f2f2;}</style>")
                    .append("</head><body>")
                    .append("<h1>Lista de Usuarios</h1>")
                    .append("<table><tr><th>ID</th><th>Alias</th><th>Nombre</th><th>Correo</th></tr>");
                
                for (Document user : users) {
                    html.append("<tr><td>").append(user.get("_id").toString()).append("</td>")
                        .append("<td>").append(user.getString("alias")).append("</td>")
                        .append("<td>").append(user.getString("nombre")).append("</td>")
                        .append("<td>").append(user.getString("correo")).append("</td></tr>");
                }
                
                html.append("</table></body></html>");
                
                byte[] response = html.toString().getBytes();
                exchange.getResponseHeaders().set("Content-Type", "text/html");
                exchange.sendResponseHeaders(200, response.length);
                OutputStream os = exchange.getResponseBody();
                os.write(response);
                os.close();
            }
        }
    }
}
