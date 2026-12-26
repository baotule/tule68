makeLesson("S194", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tầng",
        1
      ],
      [
        "set",
        "Cánh",
        5
      ],
      [
        "set",
        "Góc",
        72
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "set",
        "Nét",
        0
      ],
      [
        "set",
        "Lệch",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "say",
        "Chọn tầng"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Tầng",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Tầng"
            ],
            3
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Tầng ",
          [
            "var",
            "Tầng"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "dir",
        90
      ],
      [
        "set",
        "R",
        70
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "set",
        "Nét",
        0
      ],
      [
        "set",
        "Lệch",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "width",
        3
      ],
      [
        "repeat",
        [
          "var",
          "Tầng"
        ],
        [
          [
            "set",
            "R",
            [
              "-",
              [
                "var",
                "R"
              ],
              14
            ]
          ],
          [
            "set",
            "Nửa",
            [
              "/",
              [
                "var",
                "Góc"
              ],
              2
            ]
          ],
          [
            "turn",
            [
              "var",
              "Nửa"
            ]
          ],
          [
            "add",
            "Lệch",
            [
              "var",
              "Nửa"
            ]
          ],
          [
            "repeat",
            [
              "var",
              "Cánh"
            ],
            [
              [
                "down"
              ],
              [
                "turn",
                -25
              ],
              [
                "move",
                [
                  "var",
                  "R"
                ]
              ],
              [
                "turn",
                50
              ],
              [
                "move",
                [
                  "var",
                  "R"
                ]
              ],
              [
                "turn",
                130
              ],
              [
                "move",
                [
                  "var",
                  "R"
                ]
              ],
              [
                "turn",
                50
              ],
              [
                "move",
                [
                  "var",
                  "R"
                ]
              ],
              [
                "turn",
                155
              ],
              [
                "up"
              ],
              [
                "turn",
                [
                  "var",
                  "Góc"
                ]
              ],
              [
                "add",
                "Nét",
                1
              ]
            ]
          ],
          [
            "add",
            "Vòng",
            1
          ],
          [
            "push",
            [
              "var",
              "R"
            ],
            "Dãy"
          ]
        ]
      ],
      [
        "go",
        -100,
        -95
      ],
      [
        "send",
        "Hoa"
      ],
      [
        "say",
        [
          "join",
          "Cánh ",
          [
            "var",
            "Nét"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hoa"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "receive",
        "Hoa"
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Nét"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Hoa"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Lệch"
        ]
      ]
    ]
  ],
  "vars": [
    "Tầng",
    "Cánh",
    "R",
    "Góc",
    "Nửa",
    "Lệch",
    "Vòng",
    "Nét",
    "Biển",
    "Giờ"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "R",
    "Nửa",
    "Cánh",
    "Góc"
  ],
  "bugs": [
    {
      "path": [
        2,
        12,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Nửa",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tầng": 3,
    "Vòng": 3,
    "R": 28,
    "Nét": 15,
    "Lệch": 108,
    "Biển": 15,
    "Giờ": 108,
    "lines": 60,
    "list": "56,42,28",
    "x": -100,
    "y": -95,
    "say": "Cánh 15"
  },
  "hint": "Bỏ lệch tầng:Đặt Nửa thành 0.",
  "positions": [
    [
      0,
      0
    ],
    [
      145,
      -95
    ],
    [
      -50,
      -46
    ],
    [
      -150,
      90
    ],
    [
      150,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    52,
    36,
    36
  ],
  "layers": [
    5,
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để chọn 1, 2 hoặc 3 tầng. Bấm Bút vẽ để xóa và vẽ năm cánh hình thoi mỗi tầng. Tầng trong giảm bán kính 14, xoay 36 độ giữa tầng; một cánh có bốn cạnh. Đếm tổng cánh và xem bán kính từng tầng.",
    "call": "Không cánh nào che hết tầng trong",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tầng": 3,
          "Vòng": 3,
          "R": 28,
          "Nét": 15,
          "Lệch": 108,
          "Biển": 15,
          "Giờ": 108,
          "lines": 60,
          "list": "56,42,28",
          "x": -100,
          "y": -95,
          "say": "Cánh 15"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tầng": 1,
          "Vòng": 1,
          "R": 56,
          "Nét": 5,
          "Lệch": 36,
          "Biển": 5,
          "Giờ": 36,
          "lines": 20,
          "list": "56",
          "x": -100,
          "y": -95,
          "say": "Cánh 5"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tầng": 2,
          "Vòng": 2,
          "R": 42,
          "Nét": 10,
          "Lệch": 72,
          "Biển": 10,
          "Giờ": 72,
          "lines": 40,
          "list": "56,42",
          "x": -100,
          "y": -95,
          "say": "Cánh 10"
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
