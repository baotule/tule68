makeLesson("S177", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Số ô",
        2
      ],
      [
        "set",
        "Bước",
        80
      ],
      [
        "up"
      ],
      [
        "clear"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Số ô",
        [
          "+",
          2,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Số ô"
              ],
              1
            ],
            3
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
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -80,
        80
      ],
      [
        "dir",
        90
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "repeat",
        4,
        [
          [
            "move",
            160
          ],
          [
            "turn",
            90
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "Bước",
        [
          "/",
          160,
          [
            "var",
            "Số ô"
          ]
        ]
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        [
          "-",
          [
            "var",
            "Số ô"
          ],
          1
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "go",
            [
              "+",
              -80,
              [
                "×",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Bước"
                ]
              ]
            ],
            80
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "pos"
            ],
            -80
          ],
          [
            "up"
          ],
          [
            "go",
            -80,
            [
              "-",
              80,
              [
                "×",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Bước"
                ]
              ]
            ]
          ],
          [
            "down"
          ],
          [
            "go",
            80,
            [
              "height"
            ]
          ],
          [
            "up"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Số ô",
    "Bước",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        3,
        10
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        80
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số ô": 3,
    "Bước": 53.333333,
    "lines": 8,
    "penLength": 1280,
    "x": 80,
    "y": -26.66667
  },
  "hint": "Khung lớn:Thử cạnh 200 và điều chỉnh tọa độ.",
  "positions": [
    [
      -80,
      80
    ],
    [
      -170,
      -115
    ],
    [
      165,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    14,
    30,
    48
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Rô-bốt chọn 2, 3 hoặc 4 ô mỗi cạnh. Bấm Trường học để Bút vẽ khung vuông 160, sau đó chia đều theo cả ngang và dọc bằng Bước=160/Số ô. Cờ xanh xóa nét.",
    "call": "Bốn ô cửa có chung tâm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Số ô": 3,
          "Bước": 53.333333,
          "lines": 8,
          "penLength": 1280,
          "x": 80,
          "y": -26.66667
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Số ô": 2,
          "Bước": 80,
          "lines": 6,
          "penLength": 960,
          "x": 80,
          "y": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Số ô": 4,
          "Bước": 40,
          "lines": 10,
          "penLength": 1600,
          "x": 80,
          "y": -40
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
