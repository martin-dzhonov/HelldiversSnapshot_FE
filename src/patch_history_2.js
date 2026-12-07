const patch_history = {
    "1.000.100": {
        breaker: {
            nerf: [
                ["Magazine Capacity", [16, 13]],
                ["Recoil", [30, 55]],
            ],
        },
        punisher: {
            buff: [
                ["Magazine Capacity", [40, 60]],
                ["Damage Per Shot", [40, 45]],
                ["Stagger", [20, 35]],
            ],
        },
        slugger: {
            buff: [
                ["Magazine Capacity", [40, 60]],
            ],
        },
        spray_n_pray: {
            buff: [
                ["Damage Per Shot", [114, 192]],
                ["Fire Rate", [300, 330]],
                ["Armor Penetration", ["Very Light", "Light"]],
            ],
            nerf: [
                ["Magazine Capacity", [32, 26]]
            ],
        },
        sup_flamethrower: {
            buff: [
                ["Damage", ["+50 %"]]
            ],
        },
        sup_laser_cannon: {
            buff: [
                ["Durable Damage", [135, 300]],
                ["Armor Penetration", ["Medium", "Heavy"]],
                ["Ergonomics", [10, 45]]
            ],
        },
        backpack_shield: {
            nerf: [
                "Increased delay before recharging"
            ],
        },
        barrage_120: {
            buff: [
                "Increased duration of the bombardment",
                "Decreased spread"
            ],
        },
        barrage_380: {
            buff: [
                "Increased duration of the bombardment",
                "Decreased spread"
            ],
        }
    },

    "1.000.200": {
        sup_arc_thrower: {
            buff: [
                ["Stagger", "Increased"],
            ],
            nerf: [
                ["Distance", ["50m", "35m"]],
            ],
        },
        guard_dog: {
            buff: [
                "Restore full ammo from supply boxes"
            ],
        },
        sup_amr: {
            buff: [
                ["Projectile Damage", [350, 450]],
                ["Durable Damage", [105, 135]]
            ],
        },
        sup_recoilless_rifle: {
            buff: [
                ["Ressuply Ammo", [2, 3]]
            ],
        },
        sup_spear: {
            buff: [
                ["Ressuply Ammo", [1, 2]]
            ],
        },
        breaker_inc: {
            buff: [
                ["Damage Per Pellet", [15, 20]],
                ["Fire damage", ["+50 %"]]
            ],
        },
        liberator_pen: {
            buff: [
                "Now has a full auto mode"
            ],
        },
        dominator: {
            buff: [
                ["Damage Per Shot", [200, 300]],
                ["Stagger", [20, 30]],
            ],
        },
        diligence_cs: {
            buff: [
                ["Armor Penetration", ["Light", "Medium"]],
            ],
        },
        slugger: {
            nerf: [
                ["Damage Per Shot", [280, 250]],
                ["Stagger", [35, 20]],
                ["Demo Force", [20, 10]],
            ],
        }
    },

    "1.000.300": {
        crossbow: {
            buff: [
                ["Ressuply Magazines", [6, 8]],
                ["Stagger", [20, 35]],
                ["Muzzle Velocity", ["50m/s", "100m/s"]],
            ],
            nerf: [
                ["Explosion Radius", "Reduced"],
                ["Magazine Count", [12, 8]],
                ["Ergonomics", [65, 45]],
            ],
        },
        sup_quasar_cannon: {
            nerf: [
                ["Recharge Time", ["10s", "15s"]]
            ],
        },
        sup_laser_cannon: {
            buff: [
                ["Damage", [300, 350]],
            ],
            nerf: [
                ["Durable Damage", [300, 200]]
            ],
        },
        adjucator: {
            buff: [
                ["Magazine Count", [6, 8]],
                ["Ressuply Magazines", [6, 8]],
                ["Recoil", "Reduced"],
            ],
        },
        punisher_plas: {
            buff: [
                ["Ressuply Magazines", [6, 8]],
                "Increased projectile speed",
                "Decreased damage falloff",
            ],
            nerf: [
                ["Magazine Count", [12, 8]],
            ],
        },
        blitzer: {
            buff: [
                ["Fire Rate", [30, 45]]
            ],
        },
        eruptor: {
            nerf: [
                ["Magazine Count", [12, 6]],
                "Explosion damage drops off slightly faster"
            ],
        },
        sickle: {
            nerf: [
                ["Magazine Count", [6, 3]]
            ],
        },
        scythe: {
            buff: [
                ["Damage", [300, 350]],
            ],
            nerf: [
                ["Magazine Count", [6, 4]]
            ],
        },
        sup_railgun: {
            buff: [
                ["Armor Penetration", ["Heavy", "Anti-Tank I"]],
            ],
            nerf: [
                ["Stagger", [50, 35]],
            ],
        },
        sup_hmg: {
            buff: [
                "Third person crosshair enabled"
            ],
        },
        sentry_mg: {
            buff: [
                ["Health", [150, 200]],
            ],
        },
        sentry_arc: {
            buff: [
                ["Health", [150, 200]]
            ],
        },
        diligence_cs: {
            buff: [
                ["Damage Per Shot", [128, 140]],
                ["Ergonomics", [15, 35]],
            ],
        },
        diligence: {
            buff: [
                ["Damage Per Shot", [112, 125]],
            ],
        },
        redeemer: {
            nerf: [
                ["Recoil", [11, 15]],
            ],
        },
        peacemaker: {
            buff: [
                ["Damage Per Shot", [60, 75]],
            ],
        },
        senator: {
            buff: [
                ["Damage Per Shot", [150, 175]]
            ],
        },
        laser_pistol: {
            buff: [
                ["Damage", [150, 200]]
            ],
        },
        liberator: {
            buff: [
                ["Damage Per Shot", [55, 60]]
            ],
        },
        liberator_conc: {
            buff: [
                ["Damage Per Shot", [55, 65]]
            ],
        },
        dominator: {
            nerf: [
                ["Damage Per Shot", [300, 275]]
            ],
        },
        guard_rover: {
            nerf: [
                ["Damage", "-30%"]
            ],
        },
        guard_dog: {
            buff: [
                ["Damage Per Shot", [55, 60]]
            ],
        }
    },

    "1.000.302": {
        eruptor: {
            buff: [
                "Increased explosion damage by 40"
            ],
            nerf: [
                "Removed shrapnel from the explosion"
            ],
        }
    },

    "1.000.400": {
        sentry_rocket: {
            buff: [
                ["Distance", ["75m", "100m"]],
                ["Rockets per Salvo", [2, 1]],
                ["Explosion Radius", ["1m", "4m"]],
                ["Projectile Damage", [200, 300]]
            ],
            nerf: [
                "Decreased explosion armor penetration"
            ],
        },
        sentry_mg: {
            buff: [
                ["Cooldown", ["180s", "120s"]],
                ["Projectile Damage", [80, 90]],
                ["Durable Damage", ["7.5%", "25%"]]
            ],
        },
        sentry_gatling: {
            buff: [
                ["Projectile Damage", [80, 90]],
                ["Durable Damage", ["7.5%", "25%"]]
            ],
        },
        sentry_all: {
            buff: [
                ["Durability", ["0%", "80%"]]
            ],
        },
        encampment_hmg: {
            buff: [
                ["Rotation Speed", "+100%"]
            ],
        },
        mines_infantry: {
            buff: [
                ["Damage", [250, 350]]
            ],
        },
        mines_incendiary: {
            buff: [
                ["Damage", [150, 210]]
            ],
        },
        barrage_gatling: {
            buff: [
                ["Fire Rate", "+25%"],
                ["Rounds per Salvo", [30, 60]],
                ["Armor Penetration", ["Heavy", "Anti-Tank I"]],
                ["Cooldown", ["80s", "70s"]]
            ],
        },
        orbital_precision: {
            buff: [
                ["Cooldown", ["100s", "90s"]],
                ["Call In Time", ["4s", "2s"]]
            ],
        },
        orbital_airburst: {
            buff: [
                ["Cooldown", ["120s", "100s"]]
            ],
        },
        eagle_110mm: {
            buff: [
                "Improved targeting",
                ["Projectile Armor Penetration", ["Anti-Tank I", "Anti-Tank II"]]
            ],
            nerf: [
                ["Projectile Damage", [600, 250]],
                ["Explosion Armor Penetration", ["Anti-Tank I", "Medium"]]
            ],
        },
        eagle_strafe: {
            buff: [
                ["Uses", [3, 4]],
                ["Cooldown", ["90s", "70s"]],
                ["Armor Penetration", ["Heavy", "Anti-Tank I"]]
            ],
        },
        sup_grenade_launcher: {
            buff: [
                ["Explosion Damage", [350, 400]]
            ],
        },
        sup_hmg: {
            buff: [
                ["Projectile Damage", [100, 150]],
                ["Reload Time", ["7s", "5.5s"]],
                ["Stagger", ["Increased"]],
                ["Durable Damage", ["23%", "33%"]]
            ],
            "n/a": [
                ["Fire Rate", ["450/750/900", "450/600/750"]]
            ]
        },
        sup_mg: {
            buff: [
                ["Reload Time", ["4s", "3.5s"]],
                ["Magazine Count", [3, 4]],
                ["Projectile Damage", [80, 90]],
                ["Durable Damage", ["7.5%", "25%"]]
            ],
        },
        exo_patriot: {
            buff: [
                ["Projectile Damage", [80, 90]],
                ["Durable Damage", ["7.5%", "25%"]]
            ],
        },
        liberator: {
            buff: [
                ["Durable Damage", ["10%", "23%"]]
            ],
        },
        sup_stalwart: {
            buff: [
                ["Durable Damage", ["10%", "23%"]]
            ],
        },
        guard_dog: {
            buff: [
                ["Durable Damage", ["10%", "23%"]]
            ],
        },
        liberator_conc: {
            buff: [
                ["Durable Damage", ["23%", "35%"]]
            ],
        },
        adjucator: {
            buff: [
                ["Magazine Capacity", [25, 30]],
                ["Durable Damage", ["10%", "20%"]]
            ],
        },
        tenderizer: {
            buff: [
                ["Projectile Damage", [60, 95]],
                ["Durable Damage", ["10%", "23%"]],
                ["Stagger", [10, 15]]
            ],
            nerf: [
                ["Magazine Capacity", [35, 30]],
                ["Magazine Count", [10, 8]],
            ],
        },
        purifier: {
            buff: [
                ["Projectile Armor Penetration", ["Light", "Medium"]],
                "Decreased explosion damage falloff"
            ],
        },
        crossbow: {
            buff: [
                ["Explosion Armor Penetration", ["Light", "Medium"]],
                ["Demo Force", [15, 20]]
            ],
        },
        eruptor: {
            buff: [
                ["Damage Per Shot", [420, 570]]
            ],
        },
        diligence: {
            buff: [
                ["Durable Damage", ["10%", "25%"]]
            ],
        },
    },

    "1.001.002": {
        slugger: {
            buff: [
                ["Stagger", [20, 30]],
            ],
            nerf: [
                ["Spread", [6, 20]],
                ["Drag", ["50%", "200%"]]
            ],
        },
        breaker_inc: {
            nerf: [
                ["Magazine Count", [6, 4]],
                ["Recoil", [28, 41]]
            ],
        },
        crossbow: {
            buff: [
                "Is now one-handed"
            ],
        },
        grenade_pistol: {
            buff: [
                ["Ressuply Ammo", [2, 4]]
            ],
            nerf: [
                ["Magazine Count", [8, 6]],
            ],
        },
        guard_dog: {
            buff: [
                ["Magazine Count", [6, 8]]
            ],
        },
        barrage_walking: {
            buff: [
                ["Number of Salvos", [3, 5]],
            ],
            "n/a": [
                "Decreased movement speed by 40%"
            ]
        },
        barrage_120: {
            buff: [
                ["Cooldown", [240, 180]],
                "Reduced time between Salvos"
            ],
        }
    },
    "1.001.100": {
        liberator: {
            buff: [
                ["Damage Per Shot", [60, 70]],
                ["Durable Damage", [14, 17]],
                ["Stagger", [10, 15]],
                ["Magazine Count", [7, 8]],
                ["Magazine Count Initial", [5, 6]]
            ]
        },
        "knight": {
            buff: [
                ["Damage Per Shot", [50, 65]],
                ["Durable Damage", [5, 7]]
            ]
        }
    }
};

export {
    patch_history
};