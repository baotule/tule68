makeLesson("S289", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        40
      ],
      [
        "set",
        "Giai",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Đoán",
        0
      ],
      [
        "set",
        "Bước đo",
        0
      ],
      [
        "go",
        -120,
        90
      ],
      [
        "send",
        "Đặt"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Giai"
            ],
            0
          ],
          [
            "=",
            [
              "var",
              "Giai"
            ],
            4
          ]
        ],
        [
          [
            "set",
            "Bước",
            [
              "-",
              110,
              [
                "var",
                "Bước"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Giai"
            ],
            0
          ],
          [
            "=",
            [
              "var",
              "Giai"
            ],
            4
          ]
        ],
        [
          [
            "set",
            "Giai",
            1
          ],
          [
            "together",
            "Đo"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Đo"
      ],
      [
        "go",
        -120,
        90
      ],
      [
        "send",
        "Đặt"
      ],
      [
        "set",
        "x đầu",
        [
          "pos"
        ]
      ],
      [
        "glide",
        1,
        [
          "+",
          [
            "pos"
          ],
          [
            "var",
            "Bước"
          ]
        ],
        0
      ],
      [
        "set",
        "x sau",
        [
          "pos"
        ]
      ],
      [
        "set",
        "Bước đo",
        [
          "-",
          [
            "var",
            "x sau"
          ],
          [
            "var",
            "x đầu"
          ]
        ]
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Giai",
        2
      ]
    ],
    [
      0,
      [
        "receive",
        "Đặt"
      ],
      [
        "go",
        0,
        -130
      ],
      [
        "set",
        "Đoán",
        0
      ]
    ],
    [
      1,
      [
        "receive",
        "Đặt"
      ],
      [
        "go",
        -155,
        -90
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Giai"
          ],
          2
        ],
        [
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
                "x",
                [
                  "mx"
                ]
              ]
            ]
          ],
          [
            "set",
            "Đoán",
            [
              "pos"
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
        "if",
        [
          "=",
          [
            "var",
            "Giai"
          ],
          2
        ],
        [
          [
            "set",
            "Giai",
            3
          ],
          [
            "together",
            "Đón"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đón"
      ],
      [
        "glide",
        1,
        [
          "var",
          "Đoán"
        ],
        -90
      ]
    ],
    [
      2,
      [
        "receive",
        "Đón"
      ],
      [
        "glide",
        1,
        [
          "+",
          [
            "var",
            "x sau"
          ],
          [
            "var",
            "Bước đo"
          ]
        ],
        -90
      ],
      [
        "set",
        "Sai",
        [
          "math",
          "abs",
          [
            "-",
            [
              "pos"
            ],
            [
              "var",
              "Đoán"
            ]
          ]
        ]
      ],
      [
        "set",
        "Giai",
        4
      ],
      [
        "say",
        [
          "join",
          "Lệch ",
          [
            "var",
            "Sai"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bước",
    "x đầu",
    "x sau",
    "Đoán",
    "Sai",
    "Giai",
    "Bước đo"
  ],
  "lists": {},
  "hiddenVars": [
    "Giai"
  ],
  "bugs": [
    {
      "path": [
        9,
        2
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        1,
        [
          "var",
          "x sau"
        ],
        -90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 40,
    "x đầu": -120,
    "x sau": -80,
    "Bước đo": 40,
    "Đoán": -40,
    "Sai": 0,
    "thirdX": -40,
    "other": -40,
    "thirdY": -90,
    "otherY": -90,
    "Giai": 4
  },
  "hint": "Gió khác:Cho bóng đổi tốc độ ở mẫu thứ hai và thử dự đoán lại.",
  "positions": [
    [
      0,
      -130
    ],
    [
      -155,
      -90
    ],
    [
      -120,
      90
    ],
    [
      150,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    27,
    66,
    92
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Bước chọn 40/70. Bấm Bóng lấy mẫu: x đầu=-120 ở y90, sau 1 giây Bóng tới y=0; hệ thống ghi x sau và bước thực. Kéo Bạn nhỏ dọc hàng y=-130 để dự đoán x Bóng tại y=-90 ở giây kế. Bấm Thỏ: Thỏ chạy tới dự đoán, Bóng chạy tiếp cùng bước, đo Sai là khoảng cách thật theo x. Bấm Bóng để thử lại.",
    "call": "Đánh dấu sai lệch giữa dự đoán và điểm gặp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.6
          },
          {
            "drag": [
              [
                0,
                -130
              ],
              [
                -20,
                -130
              ],
              [
                -40,
                -130
              ]
            ],
            "startActor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Bước": 40,
          "x đầu": -120,
          "x sau": -80,
          "Bước đo": 40,
          "Đoán": -40,
          "Sai": 0,
          "thirdX": -40,
          "other": -40,
          "thirdY": -90,
          "otherY": -90,
          "Giai": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.6
          },
          {
            "drag": [
              [
                0,
                -130
              ],
              [
                20,
                -130
              ],
              [
                40,
                -130
              ]
            ],
            "startActor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Bước": 40,
          "Đoán": 40,
          "Sai": 80,
          "thirdX": -40,
          "other": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 1.6
          },
          {
            "drag": [
              [
                0,
                -130
              ],
              [
                10,
                -130
              ],
              [
                20,
                -130
              ]
            ],
            "startActor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Bước": 70,
          "x sau": -50,
          "Bước đo": 70,
          "Đoán": 20,
          "Sai": 0,
          "thirdX": 20,
          "other": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Giai": 0,
          "Sai": 0
        }
      }
    ]
  },
  "varPositions": {
    "Bước": [
      6,
      6
    ],
    "x đầu": [
      145,
      6
    ],
    "x sau": [
      285,
      6
    ],
    "Đoán": [
      6,
      34
    ],
    "Sai": [
      145,
      34
    ],
    "Bước đo": [
      285,
      34
    ]
  },
  "printCompact": true
});
