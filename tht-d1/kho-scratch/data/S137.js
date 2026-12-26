makeLesson("S137", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        -115
      ],
      [
        "set",
        "Vị trí",
        0
      ],
      [
        "send",
        "Cập nhật"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "set",
            "Vị trí",
            [
              "mx"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Vị trí"
              ],
              150
            ],
            [
              [
                "set",
                "Vị trí",
                150
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Vị trí"
              ],
              -150
            ],
            [
              [
                "set",
                "Vị trí",
                -150
              ]
            ]
          ],
          [
            "x",
            [
              "var",
              "Vị trí"
            ]
          ],
          [
            "send",
            "Cập nhật"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "set",
        "Trái",
        [
          "round",
          [
            "-",
            50,
            [
              "/",
              [
                "var",
                "Vị trí"
              ],
              3
            ]
          ]
        ]
      ],
      [
        "set",
        "Phải",
        [
          "-",
          100,
          [
            "var",
            "Trái"
          ]
        ]
      ],
      [
        "set",
        "Cân",
        [
          "-",
          [
            "var",
            "Phải"
          ],
          [
            "var",
            "Trái"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Cân"
          ],
          0
        ],
        [
          [
            "set",
            "Bên",
            "Cân bằng"
          ]
        ],
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "Cân"
              ],
              0
            ],
            [
              [
                "set",
                "Bên",
                "Trái"
              ]
            ],
            [
              [
                "set",
                "Bên",
                "Phải"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "size",
        [
          "+",
          40,
          [
            "var",
            "Trái"
          ]
        ]
      ],
      [
        "effect",
        "brightness",
        [
          "/",
          [
            "-",
            [
              "var",
              "Trái"
            ],
            50
          ],
          3
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Hiện"
      ],
      [
        "size",
        [
          "+",
          40,
          [
            "var",
            "Phải"
          ]
        ]
      ],
      [
        "effect",
        "brightness",
        [
          "/",
          [
            "-",
            [
              "var",
              "Phải"
            ],
            50
          ],
          3
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "x",
        [
          "round",
          [
            "×",
            0.6,
            [
              "var",
              "Vị trí"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Vị trí",
    "Trái",
    "Phải",
    "Cân",
    "Bên"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Trái",
        [
          "round",
          [
            "+",
            50,
            [
              "/",
              [
                "var",
                "Vị trí"
              ],
              3
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vị trí": -120,
    "Trái": 90,
    "Phải": 10,
    "Cân": -80,
    "Bên": "Trái",
    "fourthSize": 130,
    "fifthSize": 50,
    "x": -120,
    "other": -72
  },
  "hint": "Vùng hẹp:Giới hạn ±100, sửa công thức tỉ lệ.",
  "positions": [
    [
      0,
      -115
    ],
    [
      0,
      65
    ],
    [
      0,
      -15
    ],
    [
      -130,
      0
    ],
    [
      130,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    25,
    65,
    70,
    70
  ],
  "layers": [
    5,
    4,
    1,
    2,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Ong ngang hàng dưới từ −150 đến 150. Hai bảng Trái/Phải đổi độ sáng và kích cỡ theo khoảng cách: Trái=50−x/3, Phải=100−Trái. Nốt nhạc dịch về phía mạnh hơn; ở tâm Hoa, hai bên cân bằng. Đây là tín hiệu thị giác, không phát âm thanh.",
    "call": "Tâm hoa cho hai bên cân bằng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -115
              ],
              [
                -60,
                -115
              ],
              [
                -120,
                -115
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Vị trí": -120,
          "Trái": 90,
          "Phải": 10,
          "Cân": -80,
          "Bên": "Trái",
          "fourthSize": 130,
          "fifthSize": 50,
          "x": -120,
          "other": -72
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -115
              ],
              [
                60,
                -115
              ],
              [
                120,
                -115
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Trái": 10,
          "Phải": 90,
          "Cân": 80,
          "Bên": "Phải",
          "fourthSize": 50,
          "fifthSize": 130,
          "other": 72
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -115
              ],
              [
                -45,
                -115
              ],
              [
                -90,
                -115
              ]
            ],
            "startActor": 0
          },
          {
            "drag": [
              [
                -90,
                -115
              ],
              [
                -45,
                -115
              ],
              [
                0,
                -115
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Trái": 50,
          "Phải": 50,
          "Cân": 0,
          "Bên": "Cân bằng",
          "fourthSize": 90,
          "fifthSize": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -115
              ],
              [
                90,
                -115
              ],
              [
                180,
                -115
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Vị trí": 150,
          "Trái": 0,
          "Phải": 100,
          "x": 150
        }
      }
    ]
  },
  "varPositions": {
    "Vị trí": [
      6,
      6
    ],
    "Trái": [
      155,
      6
    ],
    "Phải": [
      300,
      6
    ],
    "Cân": [
      6,
      34
    ],
    "Bên": [
      155,
      34
    ]
  },
  "printCompact": true
});
