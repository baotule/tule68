makeLesson("S223", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tuổi",
        10
      ],
      [
        "set",
        "Giá",
        0
      ],
      [
        "set",
        "Giảm",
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
        "Tuổi",
        [
          "+",
          10,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Tuổi"
              ],
              9
            ],
            4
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
        "either",
        [
          "<",
          [
            "var",
            "Tuổi"
          ],
          12
        ],
        [
          [
            "set",
            "Giảm",
            15
          ]
        ],
        [
          [
            "set",
            "Giảm",
            0
          ]
        ]
      ],
      [
        "set",
        "Giá",
        [
          "-",
          40,
          [
            "var",
            "Giảm"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Trả ",
          [
            "join",
            [
              "var",
              "Giá"
            ],
            " nghìn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tuổi",
    "Giá",
    "Giảm"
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
        "<",
        [
          "var",
          "Tuổi"
        ],
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tuổi": 10,
    "Giá": 25,
    "Giảm": 15,
    "say": "Trả 25 nghìn"
  },
  "hint": "Đổi giá:Thử giá 50, giảm 20 nghìn.",
  "positions": [
    [
      -140,
      -70
    ],
    [
      145,
      -70
    ],
    [
      0,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    100
  ],
  "layers": [
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để đổi tuổi 10, 11, 12, 13 rồi về 10. Bấm Vé A để in giá: vé thường 40 nghìn, trẻ dưới 12 được giảm 15 nghìn. Ô Giá và Giảm là số nghìn đồng; đổi tuổi rồi in vé mới.",
    "call": "Vé in mức giảm và giá phải trả",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tuổi": 10,
          "Giá": 25,
          "Giảm": 15,
          "say": "Trả 25 nghìn"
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
            "actor": 2
          }
        ],
        "expect": {
          "Tuổi": 12,
          "Giá": 40,
          "Giảm": 0
        }
      },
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
          "Tuổi": 11,
          "Giá": 25,
          "Giảm": 15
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
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tuổi": 13,
          "Giá": 40,
          "Giảm": 0
        }
      }
    ]
  }
});
