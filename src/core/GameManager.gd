# GameManager.gd
# Gerenciador principal - Neon

extends Node

enum GameState { MENU, PLAYING, DEAD, VICTORY, LOADING }

signal state_changed(new_state)
signal player_count_changed(count)

var current_state: GameState = GameState.MENU
var players_alive: int = 0
var match_time: float = 0.0

func _ready():
	print("Neon GameManager iniciado")

func start_match(player_count: int = 50):
	players_alive = player_count
	match_time = 0.0
	change_state(GameState.PLAYING)
	emit_signal("player_count_changed", players_alive)
	print("Partida iniciada com ", players_alive, " jogadores")

func player_eliminated():
	players_alive = max(players_alive - 1, 0)
	emit_signal("player_count_changed", players_alive)
	if players_alive <= 1:
		change_state(GameState.VICTORY)
		print("Vitória!")

func change_state(new_state: GameState):
	current_state = new_state
	emit_signal("state_changed", new_state)

func _process(delta):
	if current_state == GameState.PLAYING:
		match_time += delta
