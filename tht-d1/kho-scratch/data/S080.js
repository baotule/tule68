makeLesson("S080", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Vai",
        1
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -120,
        -30
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        120,
        -30
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Vai",
        [
          "-",
          3,
          [
            "var",
            "Vai"
          ]
        ]
      ],
      [
        "add",
        "Lượt",
        1
      ],
      [
        "nextCostume"
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đổi"
      ],
      [
        "x",
        [
          "×",
          120,
          [
            "-",
            [
              "×",
              2,
              [
                "var",
                "Vai"
              ]
            ],
            3
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Vai"
          ],
          1
        ],
        [
          [
            "say",
            "Cá kể: mình vừa tỉnh!"
          ]
        ],
        [
          [
            "say",
            ""
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đổi"
      ],
      [
        "x",
        [
          "×",
          -120,
          [
            "-",
            [
              "×",
              2,
              [
                "var",
                "Vai"
              ]
            ],
            3
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Vai"
          ],
          2
        ],
        [
          [
            "say",
            "Rùa kể: Cá đang mơ."
          ]
        ],
        [
          [
            "say",
            ""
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
        "if",
        [
          "=",
          [
            "var",
            "Vai"
          ],
          1
        ],
        [
          [
            "say",
            "Cá kể: mình vừa tỉnh!"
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
            "Vai"
          ],
          2
        ],
        [
          [
            "say",
            "Rùa kể: Cá đang mơ."
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Vai",
    "Lượt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Vai",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vai": 2,
    "Lượt": 1,
    "x": 120,
    "other": -120,
    "thirdWear": 2,
    "say": "Rùa kể: Cá đang mơ."
  },
  "hint": "Kể thêm:Thêm lượt kể cho một nhân vật khác.",
  "positions": [
    [
      -120,
      -30
    ],
    [
      120,
      -30
    ],
    [
      0,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    31,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm Bong bóng để đổi vai Cá/Rùa. Người kể đứng bên trái, nhân vật trong mơ đứng bên phải. Mỗi lần đổi hai bạn tự đổi chỗ và lời. Bấm người kể để kể đúng vai, bấm bong bóng lần nữa trở về.",
    "call": "Cá tỉnh giấc và kể lại vai mình",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Vai": 2,
          "Lượt": 1,
          "x": 120,
          "other": -120,
          "thirdWear": 2,
          "say": "Rùa kể: Cá đang mơ."
        }
      },
      {
        "kind": "timeline",
        "steps": [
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
          "Vai": 1,
          "Lượt": 2,
          "x": -120,
          "other": 120,
          "thirdWear": 1,
          "say": "Cá kể: mình vừa tỉnh!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Vai": 1,
          "Lượt": 0,
          "say": "Cá kể: mình vừa tỉnh!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Vai": 2,
          "Lượt": 1,
          "say": "Rùa kể: Cá đang mơ."
        }
      }
    ]
  }
});
