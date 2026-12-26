makeLesson("S215", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Vé",
        1
      ],
      [
        "set",
        "Dư",
        10
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Vé",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Vé"
            ],
            4
          ]
        ]
      ],
      [
        "set",
        "Dư",
        [
          "-",
          20,
          [
            "×",
            5,
            [
              "+",
              [
                "var",
                "Vé"
              ],
              1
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
      0,
      [
        "receive",
        "Báo"
      ],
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
  "vars": [
    "Vé",
    "Dư"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Dư",
        [
          "-",
          20,
          [
            "×",
            5,
            [
              "var",
              "Vé"
            ]
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Vé": 4,
    "Dư": -5,
    "say": "Dư -5"
  },
  "hint": "Giá khác:Thử vé 4 nghìn và túi 18 nghìn.",
  "positions": [
    [
      -145,
      -30
    ],
    [
      120,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Túi có 20 nghìn, mỗi vé 5 nghìn. Bấm Vé A chọn số vé đã mua từ 1 đến 4. Tính tiền còn sau khi mua thêm đúng một vé. Dư âm nghĩa là thiếu, bằng 0 là vừa đủ.",
    "call": "Báo số tiền còn hay thiếu",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          }
        ],
        "expect": {
          "Vé": 4,
          "Dư": -5,
          "say": "Dư -5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Vé": 2,
          "Dư": 5,
          "say": "Dư 5"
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
          }
        ],
        "expect": {
          "Vé": 3,
          "Dư": 0,
          "say": "Dư 0"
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
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Vé": 1,
          "Dư": 10
        }
      }
    ]
  }
});
