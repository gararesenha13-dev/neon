# VehicleController.gd
# Controle de carro individual - Neon
# Estilo GTA: aceleração, freio, direção, freio de mão

extends VehicleBody3D

@export var max_steer := 0.8
@export var engine_power := 300.0
@export var brake_power := 50.0

func _physics_process(delta):
	var steer = Input.get_axis("right", "left") * max_steer
	steering = move_toward(steering, steer, delta * 5.0)

	var accel = Input.get_axis("back", "forward")
	engine_force = accel * engine_power

	if Input.is_action_pressed("brake"):
		brake = brake_power
	else:
		brake = 0.0
