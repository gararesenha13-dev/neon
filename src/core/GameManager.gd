# GameManager.gd
# Gerenciador principal do jogo - Neon

extends Node

enum GameState { MENU, PLAYING, DEAD, VICTORY }

var current_state = GameState.MENU
var players_alive := 0

func start_match():
	current_state = GameState.PLAYING
	players_alive = 50 # exemplo battle royale
	print("Partida iniciada")

func player_died():
	players_alive -= 1
	if players_alive <= 1:
		current_state = GameState.VICTORY
		print("Vitória!")

func _process(_delta):
	match current_state:
		GameState.PLAYING:
			pass # lógica de partida
		GameState.VICTORY:
			pass
