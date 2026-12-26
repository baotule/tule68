makeLesson("S072", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        50
      ],
      [
        "set",
        "Sâu",
        0
      ],
      [
        "effect",
        "brightness",
        0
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
            "sety",
            [
              "my"
            ]
          ],
          [
            "set",
            "Sâu",
            [
              "-",
              50,
              [
                "height"
              ]
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Sâu"
              ],
              0
            ],
            [
              [
                "set",
                "Sâu",
                0
              ]
            ]
          ],
          [
            "effect",
            "brightness",
            [
              "/",
              [
                "×",
                -1,
                [
                  "var",
                  "Sâu"
                ]
              ],
              2
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Sâu"
          ],
          100
        ],
        [
          [
            "say",
            "Chỉ còn bóng"
          ]
        ],
        [
          [
            "say",
            "Còn thấy Cá"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Sâu"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        3
      ],
      "kind": "variable",
      "wrong": [
        "effect",
        "brightness",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sâu": 150,
    "y": -100,
    "brightness": -75,
    "say": "Chỉ còn bóng"
  },
  "hint": "Vùng sâu hơn:Thử ngưỡng 130.",
  "positions": [
    [
      0,
      50
    ],
    [
      175,
      -125
    ],
    [
      0,
      110
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    25,
    90
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ kéo Cá xuống theo trục y từ mặt nước y=50. Độ sâu là 50−y, không nhỏ hơn 0; độ sáng giảm một nửa độ sâu (hiệu ứng âm). Bấm Rùa để kiểm: sâu trên 100 thì chỉ còn bóng. Cờ xanh làm mới.",
    "call": "Rùa gọi bạn khi chỉ còn bóng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                0,
                -25
              ],
              [
                0,
                -100
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Sâu": 150,
          "y": -100,
          "brightness": -75,
          "say": "Chỉ còn bóng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                0,
                35
              ],
              [
                0,
                20
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Sâu": 30,
          "y": 20,
          "brightness": -15,
          "say": "Còn thấy Cá"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                0,
                75
              ],
              [
                0,
                100
              ]
            ],
            "startActor": 0
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Sâu": 0,
          "y": 100,
          "brightness": 0,
          "say": "Còn thấy Cá"
        }
      }
    ]
  }
});
