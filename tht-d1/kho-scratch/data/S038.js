makeLesson("S038", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Ga",
        3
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
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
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
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Ga",
            [
              "-",
              5,
              [
                "var",
                "Ga"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Ga ",
              [
                "var",
                "Ga"
              ]
            ]
          ],
          [
            "send",
            "Đích"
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
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "send",
            "Chạy"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chạy"
      ],
      [
        "go",
        -180,
        -55
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Bậc",
        1
      ],
      [
        "set",
        "Đoạn",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Ga"
        ],
        [
          [
            "send",
            "Bậc"
          ],
          [
            "add",
            "Bậc",
            1
          ]
        ]
      ],
      [
        "add",
        "Bậc",
        -2
      ],
      [
        "repeat",
        [
          "-",
          [
            "var",
            "Ga"
          ],
          1
        ],
        [
          [
            "send",
            "Bậc"
          ],
          [
            "add",
            "Bậc",
            -1
          ]
        ]
      ],
      [
        "say",
        "Dừng"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        0,
        10
      ]
    ],
    [
      3,
      [
        "receive",
        "Đích"
      ],
      [
        "go",
        [
          "-",
          [
            "×",
            100,
            [
              "var",
              "Ga"
            ]
          ],
          300
        ],
        10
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
          "×",
          20,
          [
            "var",
            "Bậc"
          ]
        ]
      ],
      [
        "repeat",
        3,
        [
          [
            "dx",
            [
              "/",
              [
                "var",
                "Đoạn"
              ],
              3
            ]
          ],
          [
            "wait",
            0.12
          ]
        ]
      ],
      [
        "push",
        [
          "var",
          "Đoạn"
        ],
        "Dãy"
      ]
    ]
  ],
  "vars": [
    "Ga",
    "Bậc",
    "Đoạn",
    "Bận",
    "i"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        8,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Bậc",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ga": 3,
    "Bậc": 0,
    "x": 0,
    "fourthX": 0,
    "list": "20,40,60,40,20"
  },
  "hint": "Đường khác:Thử bước 15 và ga tối đa 4.",
  "positions": [
    [
      -180,
      -55
    ],
    [
      0,
      100
    ],
    [
      110,
      -120
    ],
    [
      0,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    25,
    37,
    55
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Rô-bốt chọn ga tối đa 2 hoặc 3. Bấm Cầu thang để xe chạy từng bậc từ 1 lên ga, rồi giảm từng bậc về 1. Mỗi bậc đi 20 nhân bậc; bảng lưu quãng đường mỗi bậc. Không chạy chồng lượt.",
    "call": "Hiện đoạn đi được ở từng tốc độ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3.5
          }
        ],
        "expect": {
          "Ga": 3,
          "Bậc": 0,
          "x": 0,
          "fourthX": 0,
          "list": "20,40,60,40,20"
        }
      },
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
            "delay": 2
          }
        ],
        "expect": {
          "Ga": 2,
          "x": -100,
          "fourthX": -100,
          "list": "20,40,20"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 3.5
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Ga": 2,
          "x": -100,
          "fourthX": -100,
          "list": "20,40,20"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      10,
      150,
      170
    ]
  }
});
