import axios, { AxiosInstance } from "axios";
import type { 
  TravelQueryRequest, 
  TravelPlanResponse, 
  ChatRequest, 
  ChatResponse, 
  SearchRequest, 
  SearchResultsResponse,
  FileAnalysisResponse,
  FileAnalysisRequest 
} from "./types";

class TravelmateAPI {
  private api: AxiosInstance;

  constructor(baseURL: string = "http://localhost:8000") {
    this.api = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 120000, // 2 minutes for long-running requests
    });

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error("API Error:", error.response?.data || error.message);
        throw error;
      }
    );
  }

  // ── Travel Planning ──────────────────────────────────────────
  /**
   * Generate a complete travel plan
   */
  async generateTravelPlan(input: TravelQueryRequest): Promise<TravelPlanResponse> {
    try {
      const response = await this.api.post<TravelPlanResponse>("/api/v1/travel/plan", input);
      return response.data;
    } catch (error) {
      console.error("Error generating travel plan:", error);
      throw error;
    }
  }

  // ── Chat ─────────────────────────────────────────────────────
  /**
   * Send a chat message to TravelMate AI
   */
  async sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
    try {
      const response = await this.api.post<ChatResponse>("/api/v1/chat/message", request);
      return response.data;
    } catch (error) {
      console.error("Error sending chat message:", error);
      throw error;
    }
  }

  /**
   * Clear a conversation session
   */
  async clearChatSession(sessionId: string): Promise<{ message: string }> {
    try {
      const response = await this.api.delete(`/api/v1/chat/session/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error("Error clearing chat session:", error);
      throw error;
    }
  }

  // ── Search ──────────────────────────────────────────────────
  /**
   * Search flights, hotels, and activities
   */
  async searchAll(searchRequest: SearchRequest): Promise<SearchResultsResponse> {
    try {
      const response = await this.api.post<SearchResultsResponse>("/api/v1/search/all", searchRequest);
      return response.data;
    } catch (error) {
      console.error("Error searching:", error);
      throw error;
    }
  }

  /**
   * Get destination overview
   */
  async getDestinationOverview(destination: string): Promise<{ destination: string; overview: string }> {
    try {
      const response = await this.api.get(`/api/v1/search/destination`, {
        params: { destination },
      });
      return response.data;
    } catch (error) {
      console.error("Error getting destination overview:", error);
      throw error;
    }
  }

  // ── File Analysis ────────────────────────────────────────────
  /**
   * Upload and analyze a travel document
   */
  async analyzeFile(file: File): Promise<FileAnalysisResponse> {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await this.api.post<FileAnalysisResponse>(
        "/api/v1/files/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error analyzing file:", error);
      throw error;
    }
  }

  // ── Health Check ────────────────────────────────────────────
  /**
   * Check if backend is healthy
   */
  async healthCheck(): Promise<{ status: string }> {
    try {
      const response = await this.api.get("/api/v1/health");
      return response.data;
    } catch (error) {
      console.error("Error checking health:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const travelApi = new TravelmateAPI();
export default TravelmateAPI;
