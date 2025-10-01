package main

import (
	"fmt"
	"os"
	"path/filepath"
)

func main() {
	fmt.Println("Embedding UI assets...")
	
	// Check if dist directory exists
	distPath := "../../web/frontend/dist"
	if _, err := os.Stat(distPath); os.IsNotExist(err) {
		fmt.Printf("Warning: %s does not exist. Run 'bun run build' first.\n", distPath)
		return
	}
	
	// Copy dist files to build directory
	buildPath := "../../web/build/dist"
	if err := os.MkdirAll(buildPath, 0755); err != nil {
		fmt.Printf("Error creating build directory: %v\n", err)
		return
	}
	
	// Copy all files from dist to build
	err := filepath.Walk(distPath, func(path string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		
		relPath, err := filepath.Rel(distPath, path)
		if err != nil {
			return err
		}
		
		destPath := filepath.Join(buildPath, relPath)
		
		if info.IsDir() {
			return os.MkdirAll(destPath, info.Mode())
		}
		
		// Copy file
		src, err := os.Open(path)
		if err != nil {
			return err
		}
		defer src.Close()
		
		dest, err := os.Create(destPath)
		if err != nil {
			return err
		}
		defer dest.Close()
		
		_, err = dest.ReadFrom(src)
		return err
	})
	
	if err != nil {
		fmt.Printf("Error copying files: %v\n", err)
		return
	}
	
	fmt.Println("UI assets embedded successfully!")
}
