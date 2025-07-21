import type { Express } from "express";
import { createServer, type Server } from "http";
import { insertContactSchema, insertProjectSchema } from "@shared/schema";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      
      // Save contact to database
      const contact = await storage.createContact(validatedData);
      
      console.log("Contact form submission saved:", contact);
      
      res.json({ 
        success: true, 
        message: "Message sent successfully",
        contact: contact
      });
    } catch (error) {
      console.error("Contact form error:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: (error as any).errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  // Get all contacts
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json({ success: true, contacts });
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contacts" 
      });
    }
  });

  // Get all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json({ success: true, projects });
    } catch (error) {
      console.error("Get projects error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch projects" 
      });
    }
  });

  // Get featured projects
  app.get("/api/projects/featured", async (req, res) => {
    try {
      const projects = await storage.getFeaturedProjects();
      res.json({ success: true, projects });
    } catch (error) {
      console.error("Get featured projects error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch featured projects" 
      });
    }
  });

  // Create a new project
  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      
      res.json({ 
        success: true, 
        message: "Project created successfully",
        project: project
      });
    } catch (error) {
      console.error("Create project error:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: (error as any).errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Internal server error" 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
