package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	sc := bufio.NewScanner(os.Stdin)

	// 1行目を読み込んでそのまま出力する例
	if sc.Scan() {
		line := sc.Text()
		fmt.Println(line)
	}
}