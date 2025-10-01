package webui

import (
	"fmt"
	"net/http"
	"github.com/gorilla/mux"
)

// Static files will be served from filesystem
// var staticFiles embed.FS

// Templates will be served from filesystem  
// var templates embed.FS

type WebUI struct {
}

func NewWebUI() *WebUI {
	return &WebUI{}
}

// RegisterRoutes registers UI routes with the router
func (w *WebUI) RegisterRoutes(router *mux.Router) {
	// Static files - serve from Vite build
	router.PathPrefix("/web/static/").Handler(
		http.StripPrefix("/web/static/", http.FileServer(http.Dir("web/frontend/dist"))),
	)
	
	// API proxy - no authentication required (handled by reverse proxy)
	webRouter := router.PathPrefix("/web").Subrouter()
	webRouter.HandleFunc("/api/proxy/{path:.*}", w.APIProxyHandler)
	
	// SPA fallback - serve index.html for all routes
	webRouter.PathPrefix("").HandlerFunc(w.SPAHandler)
	webRouter.PathPrefix("/").HandlerFunc(w.SPAHandler)
	
	// Debug: Print registered routes
	fmt.Println("WebUI routes registered:")
	fmt.Println("  - /web/static/ -> static files")
	fmt.Println("  - /web/api/proxy/{path} -> API proxy")
	fmt.Println("  - /web/ -> SPA handler")
}

// SPAHandler serves the React app for all routes
func (w *WebUI) SPAHandler(writer http.ResponseWriter, req *http.Request) {
	// Serve index.html for all routes (React Router will handle client-side routing)
	http.ServeFile(writer, req, "web/frontend/dist/index.html")
}
