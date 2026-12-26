makeLesson("S174", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Cao",
        120
      ],
      [
        "set",
        "Bậc",
        0
      ],
      [
        "set",
        "Đoạn",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "dir",
        90
      ],
      [
        "go",
        -40,
        -80
      ],
      [
        "say",
        "Chọn bậc"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Bậc"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Bậc"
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
        "Bậc"
      ],
      [
        "set",
        "Đoạn",
        [
          "/",
          [
            "var",
            "Cao"
          ],
          [
            "var",
            "Bậc"
          ]
        ]
      ],
      [
        "width",
        5
      ],
      [
        "down"
      ],
      [
        "repeat",
        [
          "var",
          "Bậc"
        ],
        [
          [
            "dir",
            0
          ],
          [
            "move",
            [
              "var",
              "Đoạn"
            ]
          ],
          [
            "dir",
            90
          ],
          [
            "move",
            16
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Bậc"
          ],
          4
        ],
        [
          [
            "either",
            [
              "=",
              [
                "height"
              ],
              40
            ],
            [
              [
                "send",
                "Tới"
              ]
            ],
            [
              [
                "say",
                "Hụt"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Bậc khác"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        110,
        30
      ]
    ],
    [
      1,
      [
        "receive",
        "Tới"
      ],
      [
        "say",
        "Chạm ngưỡng"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        160,
        -120
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Bậc",
        1
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cao",
    "Bậc",
    "Đoạn"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Cao",
        90
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 24,
    "y": 40,
    "startX": -40,
    "Cao": 120,
    "Bậc": 4,
    "Đoạn": 30,
    "lines": 8,
    "say": "Chạm ngưỡng"
  },
  "hint": "Hạ chiều cao:Đổi Cao từ 120 thành 90.",
  "positions": [
    [
      -40,
      -80
    ],
    [
      110,
      30
    ],
    [
      160,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    32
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
    "guide": "Bấm Cầu thang để chọn số bậc, rồi bấm Bút vẽ. Bốn bậc thì mỗi đoạn 30 và chạm ngưỡng. Ba bậc thì khác. Chưa chọn thì chưa vẽ.",
    "call": "Bậc cuối chạm ngưỡng cửa",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": 24,
          "y": 40,
          "startX": -40,
          "Cao": 120,
          "Bậc": 4,
          "Đoạn": 30,
          "Khóa": 1,
          "lines": 8,
          "say": "Chạm ngưỡng"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": 8,
          "y": 40,
          "startX": -40,
          "Cao": 120,
          "Bậc": 3,
          "Đoạn": 40,
          "Khóa": 1,
          "lines": 6,
          "say": "Bậc khác"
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
          "x": -40,
          "y": -80,
          "startX": -40,
          "Cao": 120,
          "Bậc": 0,
          "Đoạn": 0,
          "Khóa": 0,
          "lines": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "pen": true
});
