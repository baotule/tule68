makeLesson("S077", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cây",
        0
      ],
      [
        "set",
        "Ong",
        0
      ],
      [
        "set",
        "Đủ",
        0
      ],
      [
        "show"
      ],
      [
        "go",
        0,
        -100
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "Đủ"
          ],
          0
        ],
        [
          [
            "set",
            "Cây",
            1
          ],
          [
            "say",
            "Đã bén rễ"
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
            "Đủ"
          ],
          0
        ],
        [
          [
            "set",
            "Ong",
            1
          ],
          [
            "say",
            "Đã tìm phấn"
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
          "và",
          [
            "=",
            [
              "+",
              [
                "var",
                "Cây"
              ],
              [
                "var",
                "Ong"
              ]
            ],
            2
          ],
          [
            "=",
            [
              "var",
              "Đủ"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Đủ",
            1
          ],
          [
            "send",
            "Nở"
          ],
          [
            "glide",
            0.4,
            -75,
            -30
          ],
          [
            "hide"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Nở"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "hide"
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
        "Nở"
      ],
      [
        "show"
      ]
    ],
    [
      1,
      [
        "receive",
        "Nở"
      ],
      [
        "say",
        "Cùng giữ lời"
      ]
    ]
  ],
  "vars": [
    "Cây",
    "Ong",
    "Đủ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "+",
          [
            "var",
            "Cây"
          ],
          [
            "var",
            "Ong"
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cây": 1,
    "Ong": 0,
    "Đủ": 0,
    "wear": 1,
    "thirdVisible": 1,
    "fourthVisible": 0
  },
  "hint": "Thêm bạn:Thêm một lời hứa và sửa tổng cần đủ 3.",
  "positions": [
    [
      -75,
      -30
    ],
    [
      135,
      15
    ],
    [
      0,
      -100
    ],
    [
      -75,
      45
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    30,
    68,
    62
  ],
  "layers": [
    2,
    4,
    3,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mầm cây hứa bén rễ, Ong hứa tìm phấn. Mỗi bạn chọn xong một lần, bấm Giọt nước chỉ tưới khi cả hai lời hứa xong. Khi đủ, hoa hiện trên cây; bấm lại không tưới hai lần.",
    "call": "Cây nở khi cả hai giữ lời",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Cây": 1,
          "Ong": 0,
          "Đủ": 0,
          "wear": 1,
          "thirdVisible": 1,
          "fourthVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Cây": 1,
          "Ong": 1,
          "Đủ": 1,
          "wear": 2,
          "thirdVisible": 0,
          "fourthVisible": 1
        }
      },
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
            "actor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Đủ": 1,
          "wear": 2,
          "thirdVisible": 0,
          "fourthVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Đủ": 0,
          "wear": 1,
          "fourthVisible": 0
        }
      }
    ]
  }
});
