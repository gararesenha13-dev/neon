# VehicleSystem.gd
# Sistema de veículos - Neon
# Estilo GTA: entrar/sair, física divertida, carros normais + polícia + aviões

extends Node

class_name VehicleSystem

# Tipos de veículos suportados
enum VehicleType { CAR, POLICE_CAR, MOTORCYCLE, PLANE, HELICOPTER }

var current_vehicle = null
var player_in_vehicle := false

func enter_vehicle(vehicle):
	if player_in_vehicle:
		return
	current_vehicle = vehicle
	player_in_vehicle = true
	# Esconde o personagem e ativa a câmera do veículo
	print("Entrou no veículo: ", vehicle.name)

func exit_vehicle():
	if not player_in_vehicle:
		return
	player_in_vehicle = false
	current_vehicle = null
	print("Saiu do veículo")

func _process(delta):
	if player_in_vehicle and current_vehicle:
		# Controles básicos de carro
		var input_dir = Input.get_vector("left", "right", "forward", "back")
		# Aqui entra a física do veículo (acelerar, frear, virar)
		pass
