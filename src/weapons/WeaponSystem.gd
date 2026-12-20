# WeaponSystem.gd
# Sistema de armas - Neon
# Foco: feedback bom, meta forte, armas neon/energy

extends Node

class_name WeaponSystem

var current_weapon = null
var ammo_in_mag := 0
var total_ammo := 0
var is_reloading := false

func equip_weapon(weapon_data):
	current_weapon = weapon_data
	ammo_in_mag = weapon_data.mag_size
	print("Arma equipada: ", weapon_data.name)

func shoot():
	if is_reloading or ammo_in_mag <= 0:
		return
	ammo_in_mag -= 1
	# Aqui: instancia o projétil, toca som, aplica recoil, efeito neon
	print("Tiro! Munição restante: ", ammo_in_mag)

func reload():
	if is_reloading:
		return
	is_reloading = true
	# Animação de reload + timer
	await get_tree().create_timer(1.5).timeout
	ammo_in_mag = current_weapon.mag_size
	is_reloading = false
	print("Recarregado")
