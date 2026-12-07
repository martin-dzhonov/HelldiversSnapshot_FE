const uniqueKeys = [
    "Magazine Capacity",
    "Magazine Count",
    "Starting Magazine Count",
    "Ressuply Magazines",
    "Ressuply Ammo",
    "Short Magazine Count",
    "Starting Short Magazine Count",

    "Damage",
    "Damage Per Shot",
    "Damage Per Pellet",
    "Durable Damage",
    "Fire damage",
    "Projectile Damage",
    "Explosion Damage",

    "Fire Rate",
    "RPM",

    "Reload Time",
    "Recoil",
    "Ergonomics",
    "Spread",
    "Drag",
    "Stagger",
    "Demo Force",
    "Muzzle Velocity",

    "Armor Penetration",
    "Projectile Armor Penetration",
    "Explosion Armor Penetration",

    "Explosion Radius",

    "Cooldown",
    "Uses",
    "Call In Time",
    "Recharge Time",

    "Distance",
    "Rockets per Salvo",
    "Rounds per Salvo",
    "Number of Salvos",

    "Health",
    "Durability",
];

const weaponsDict = {
    "1.000.100": {
        breaker: [
            "Decreased magazine capacity from 16 to 13",
            "Increased recoil from 30 to 55"
        ],
        punisher: [
            " Increased total ammo capacity from 40 to 60",
            "Increased stagger force",
            "Increased damage from 40 to 45 per bullet"
        ],
        spray_n_pray: [
            "Increased armor penetration",
            "Increased fire rate from 300 to 330",
            "Increased pellets from 12 to 16 per shot",
            "Decreased mag size from to 32 to 26"
        ],


        flamethrower: [
            "Increased damage per second by 50 %",
        ],
        sup_laser_cannon: [
            "Increased damage against durable enemy parts",
            "Increased armor penetration",
            "Improved ergonomics"
        ],
        backpack_shield: [
            "Increased delay before recharging"
        ],
        barrage_120: [
            "Increased duration of the bombardment",
            "Decreased spread"
        ],
        barrage_380: [
            "Increased duration of the bombardment",
            "Decreased spread"
        ]

    },
    "1.000.200": {
        sup_arc_thrower: [
            "Reduced distance from 50m to 35m",
            "Increased stagger force"
        ],
        guard_dog: [
            "Restore full ammo from supply boxes"
        ],
        sup_amr: [
            "Damage increased by 30%"
        ],
        sup_recoilless_rifle: [
            "Increased the number of rockets you restore from supply boxes from 2 to 3"
        ],
        sup_spear: [
            "Increased the number of missiles you restore from supply boxes from 1 to 2"
        ],
        breaker_inc: [
            "Damage per bullet increased 15 to 20",
            "Fire damage per tick increased by 50%"
        ],
        liberator_pen: [
            "Now has a full auto mode"
        ],
        dominator: [
            "Increased damage from 200 to 300",
            "Increased stagger"
        ],
        diligence_cs: [
            "Increased armor penetration from light to medium"
        ],
        slugger: [
            "Reduced stagger",
            "Reduced damage from 280 to 250",
            "Reduced demolition force"
        ]


    },
    "1.000.300": {
        crossbow: [
            "Slightly smaller explosion",
            "Increased stagger",
            "Decreased number of maximum mags from 12 to 8",
            "Increased number of magazines received from resupply from 6 to 8",
            "Slight reduction in ergonomics",
            "Muzzle velocity increased"
        ],
        sup_quasar_cannon: [
            "Increased recharge time by 5 seconds"
        ],
        sup_laser_cannon: [
            "Slightly increased damage",
            "Slightly reduced damage versus large volume bodies"
        ],

        adjudicator: [
            "Reduced recoil",
            "Increased maximum mags from 6 to 8",
            "Increased number of magazines received from resupply from 6 to 8",
        ],
        punisher_plas: [
            "Decreased maximum mags from 12 to 8",
            "Increased amount of magazines received from resupply from 6 to 8",
            "Increased projectile speed",
            "Decreased damage falloff"
        ],
        blitzer: [
            "Increased shots per minute from 30 to 45",
        ],
        eruptor: [
            "Decreased number of maximum mags from 12 to 6",
            "Explosion damage drops off slightly faster"
        ],
        sickle: [
            "Decreased amount of magazines from 6 down to 3"
        ],
        scythe: [
            "Increased damage from 300 to 350",
            "Decreased max number of mags from 6 down to 4"
        ],
        sup_railgun: [
            "Increased armor penetration in both safe mode and unsafe mode",
            "Stagger force slightly reduced"
        ],
        sup_hmg: [
            "Third person crosshair enabled",
        ],
        sentry_mg: [
            "Increased health"
        ],
        sentry_arc: [
            "Increased health by 33%"
        ],
        diligence_cs: [
            "Damage increased from 128 to 140",
            "Ergonomics improved"
        ],
        diligence: [
            "Damage increased from 112 to 125"
        ],
        redeemer: [
            "Slight increase in recoil"
        ],
        peacemaker: [
            "Increased damage from 60 to 75"
        ],
        senator: [
            "Increased damage from 150 to 175"
        ],
        dagger: [
            "Increased damage from 150 to 200"
        ],
        liberator: [
            "Damage increased from 55 to 60"
        ],
        liberator_conc: [
            "Damage increased from 55 to 65"
        ],
        dominator: [
            "Damage decreased from 300 to 275"
        ],
        guard_rover: [
            "Decreased damage by 30%"
        ],
        guard_dog: [
            "Slight increase in damage"
        ],
    },
    "1.000.302": {
        eruptor: [
            "Increased explosion damage by 40 and removed shrapnel from the explosion"
        ]
    },
    "1.000.400": {
        sentry_rocket: [
            "Increased target distance from 75 to 100m",
            "Decreased Rockets per salvo 2 to 1",
            "Increased explosion radius from 1m to 4m",
            "Increased projectile damage from 200 to 300",
            "Decreased explosion armor penetration"
        ],
        sentry_mg: [
            "Reduced cooldown from 180 sec to 120 sec",
            "Increased projectile damage from 80 to 90",
            "Increased projectile damage against durable* body parts from 7.5% to 25%"
        ],
        sentry_gatling: [
            "Increased projectile damage from 80 to 90",
            "Increased projectile damage against durable* body parts from 7.5% to 25%"
        ],
        sentry_all: [
            "Increased durability * from 0 % to 80 %"
        ],
        encampment_hmg: [
            "Increased rotation speed by 100%"
        ],
        mines_infantry: [
            "Increased explosion damage from 250 to 350"
        ],
        mines_incendiary: [
            "Increased explosion damage from 150 to 210"
        ],
        barrage_gatling: [
            "Increased fire rate by 25 %",
            "Increased rounds per salvo from 30 to 60",
            "Increased armor penetration",
            "Decreased cooldown from 80 sec to 70 sec"
        ],
        orbital_precision: [
            "Decreased cooldown from 100 sec to 90 sec",
            "Decreased Call In time from 4 sec to 2 sec"
        ],
        orbital_airburst: [
            "Decreased cooldown from 120 sec to 100 sec"
        ],
        eagle_110mm: [
            "Improved targeting",
            "Increased projectile armor penetration(now does 100% damage to heavily armored enemies instead of 50%)",
            "Decreased projectile damage from 600 to 250",
            "Decreased explosion armor penetration"
        ],
        eagle_strafe: [
            "Increased uses from 3 to 4",
            "Decreased cooldown from 90 sec to 70 sec",
            "Increased armor penetration(can now damage heavily armored enemies)"
        ],
        sup_grenade_launcher: [
            "Increased explosion damage by from 350 to 400"
        ],
        sup_hmg: [
            "Increased projectile damage from 100 to 150",
            "Decreased fire rate from 450/750/900 to 450/600/750",
            "Decreased reload time from 7 to 5.5 sec",
            "Increased stagger strength",
            "Increased projectile damage against durable * body parts from 23 % to 33 %"
        ],
        sup_mg: [
            "Decreased reload time from 4 to 3.5 seconds",
            "Increased max amount of Magazines from 3 to 4",
            "Increased projectile damage from 80 to 90",
            "Increased projectile damage against durable* body parts from 7.5% to 25%"
        ],
        patriot: [
            "Increased projectile damage from 80 to 90",
            "Increased projectile damage against durable* body parts from 7.5% to 25%"
        ],
        liberator: [
            "Increased projectile damage against durable * body parts from 10 % to 23 %"
        ],
        sup_stalwart: [
            "Increased projectile damage against durable * body parts from 10 % to 23 %"
        ],
        guard_dog: [
            "Increased projectile damage against durable* body parts from 10% to 23%"
        ],
        liberator_conc: [
            "Increased projectile damage against durable* body parts from 23% to 35%"
        ],
        adjudicator: [
            "Increased magazine capacity from 25 to 30",
            "Increased projectile damage against durable* body parts from 10% to 20%"
        ],
        tenderizer: [
            "Increased projectile damage from 60 to 95",
            "Increased projectile damage against durable* body parts from 10% to 17%",
            "Decreased ammo capacity from 35 to 30",
            "Decreased number of magazines from 10 to 8",
            "Increased stagger strength"
        ],
        purifier: [
            "Increased projectile armor penetration to be the same as the explosion",
            "Decreased explosion damage falloff"
        ],
        crossbow: [
            "Increased explosion armor penetration to be the same as the projectile",
            "Increased demolition strength"
        ],
        eruptor: [
            "Increased total damage from 420 to 570 damage per shot"
        ],
        diligence: [
            "Increased projectile damage against durable* body parts from 10% to 25%"
        ],
        "1.001.002": {
            "slugger": [
                "Increased stagger force",
                "Increased spread",
                "Increased drag"
            ],
            "breaker_inc": [
                "Decreased number of magazines from 6 to 4",
                "Increased recoil from 28 to 41"
            ],
            crossbow: [
                "Is now one-handed"
            ],
            grenade_pistol: [
                "Decreased ammo capacity from 8 to 6",
                "Increased the number of rounds replenished from an ammo box from 2 to 4"
            ],
            guard_dog: [
                "Increased number of magazines from 6 to 8"
            ],
            barrage_walking: [
                "Increased number of salvos 3 to 5",
                "Decreased movement speed by 40%"
            ],
            barrage_120: [
                "Decreased cooldown from 240s to 180s",
                "Reduced time between salvoes"
            ]
        }
    }
};
