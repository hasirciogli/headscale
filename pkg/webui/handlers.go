package webui

import (
	"fmt"
	"net/http"
	"github.com/gorilla/mux"
)

// APIProxyHandler proxies API requests to the main Headscale API
func (w *WebUI) APIProxyHandler(writer http.ResponseWriter, req *http.Request) {
	// No authentication required - proxy only
	vars := mux.Vars(req)
	path := vars["path"]

	// Proxy to Headscale API
	apiURL := fmt.Sprintf("http://localhost:8080/api/v1/%s", path)

	// Simple proxy implementation
	resp, err := http.Get(apiURL)
	if err != nil {
		http.Error(writer, "API Error", http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()

	// Forward response directly
	writer.Header().Set("Content-Type", "application/json")
	writer.WriteHeader(resp.StatusCode)

	// Copy response body
	buf := make([]byte, 1024)
	for {
		n, err := resp.Body.Read(buf)
		if n > 0 {
			writer.Write(buf[:n])
		}
		if err != nil {
			break
		}
	}
}