# WeaponData.gd
# Dados de uma arma - Neon

extends Resource
class_name WeaponData

@export var name: String = "Arma"
@export var damage: float = 20.0
@export var fire_rate: float = 0.15
@export var mag_size: int = 30
@export var reload_time: float = 1.6
@export var spread: float = 0.05
@export var recoil: float = 0.3
@export var is_energy: bool = false  # armas neon/energy
@export var model_path: String = ""
