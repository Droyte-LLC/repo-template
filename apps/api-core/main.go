package main

import (
	"log"
	"net/http"

	"nx-monorepo-template/apps/api-core/router"
)

func main() {
	mux := router.NewRouter()

	log.Println("🚀 api-core running on http://localhost:8080")
	err := http.ListenAndServe(":8080", mux)
	if err != nil {
		log.Fatalf("Server failed: %s", err)
	}
}
