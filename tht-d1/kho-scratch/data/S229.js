makeLesson("S229", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đi",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Dư",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đi",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Đi"
            ],
            10
          ],
          30
        ]
      ],
      [
        "say",
        [
          "join",
          "7 giờ + ",
          [
            "var",
            "Đi"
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
        "go",
        -150,
        -75
      ],
      [
        "set",
        "Đến",
        [
          "var",
          "Đi"
        ]
      ],
      [
        "repeat",
        3,
        [
          [
            "glide",
            0.35,
            [
              "+",
              [
                "pos"
              ],
              85
            ],
            -75
          ],
          [
            "add",
            "Đến",
            5
          ]
        ]
      ],
      [
        "wait",
        0.4
      ],
      [
        "add",
        "Đến",
        5
      ],
      [
        "set",
        "Dư",
        [
          "-",
          30,
          [
            "var",
            "Đến"
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Dư"
          ],
          0
        ],
        [
          [
            "say",
            [
              "join",
              "Muộn ",
              [
                "math",
                "abs",
                [
                  "var",
                  "Dư"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "say",
            [
              "join",
              "Dư ",
              [
                "var",
                "Dư"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Dư"
          ],
          0
        ],
        [
          [
            "effect",
            "color",
            60
          ]
        ],
        [
          [
            "effect",
            "color",
            0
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
        -150,
        -75
      ]
    ]
  ],
  "vars": [
    "Đi",
    "Đến",
    "Dư",
    "Bước"
  ],
  "lists": {},
  "hiddenVars": [
    "Bước"
  ],
  "bugs": [
    {
      "path": [
        2,
        6
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Đến",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đi": 20,
    "Đến": 40,
    "Dư": -10,
    "other": 105,
    "say": "Muộn 10"
  },
  "hint": "Đi xa:Thử mỗi chặng 10 phút và so giờ đến.",
  "positions": [
    [
      -150,
      45
    ],
    [
      -150,
      -75
    ],
    [
      175,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    26,
    64
  ],
  "layers": [
    2,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để chọn khởi hành 7:00, 7:10 hoặc 7:20. Bấm Bạn nhỏ: đi hết 15 phút, dừng tại trường thêm 5 phút thay đồ. So với giờ vào lớp 7:30, báo phút dư hoặc muộn.",
    "call": "Chuông báo thừa hay thiếu mấy phút",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Đi": 20,
          "Đến": 40,
          "Dư": -10,
          "other": 105,
          "say": "Muộn 10"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Đi": 0,
          "Đến": 20,
          "Dư": 10,
          "say": "Dư 10"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 2.3
          }
        ],
        "expect": {
          "Đi": 10,
          "Đến": 30,
          "Dư": 0,
          "say": "Dư 0"
        }
      }
    ]
  }
});
