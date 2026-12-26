makeLesson("S269", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Vị",
        100
      ],
      [
        "set",
        "Bên",
        2
      ],
      [
        "say",
        "Chạm điểm"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        100,
        0
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                0
              ],
              [
                "set",
                "Vị",
                [
                  "pos"
                ]
              ],
              [
                "send",
                "Xét"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Xét"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Vị"
          ],
          0
        ],
        [
          [
            "set",
            "Bên",
            1
          ],
          [
            "say",
            "Trái"
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Vị"
              ],
              0
            ],
            [
              [
                "set",
                "Bên",
                2
              ],
              [
                "say",
                "Phải"
              ]
            ],
            [
              [
                "set",
                "Bên",
                0
              ],
              [
                "say",
                "Trên"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Vị",
    "Bên"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Vị"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vị": -60,
    "Bên": 1,
    "other": -60,
    "otherY": 0,
    "say": "Trái"
  },
  "hint": "Đảo dấu:Đổi nhỏ hơn thành lớn hơn.",
  "positions": [
    [
      -40,
      -120
    ],
    [
      100,
      0
    ],
    [
      0,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    36,
    50
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm hoặc kéo điểm Rô-bốt ngang sang trái, phải hoặc đúng x=0 (mốc vàng). Cáo đọc tọa độ x và phân biệt ba trường hợp. Thả chuột ở điểm mới để đọc lại.",
    "call": "Cáo đọc trái, phải hoặc trên vạch",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            100,
            0
          ],
          [
            35,
            0
          ],
          [
            -60,
            0
          ]
        ],
        "expect": {
          "Vị": -60,
          "Bên": 1,
          "other": -60,
          "otherY": 0,
          "say": "Trái"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            100,
            0
          ],
          [
            65,
            0
          ],
          [
            50,
            0
          ]
        ],
        "expect": {
          "Vị": 50,
          "Bên": 2,
          "other": 50,
          "otherY": 0,
          "say": "Phải"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            100,
            0
          ],
          [
            20,
            0
          ],
          [
            0,
            0
          ]
        ],
        "expect": {
          "Vị": 0,
          "Bên": 0,
          "other": 0,
          "otherY": 0,
          "say": "Trên"
        }
      }
    ]
  }
});
