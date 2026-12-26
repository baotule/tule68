makeLesson("S480", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Sau",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Đạt",
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Sau",
        [
          "+",
          1,
          [
            "round",
            [
              "/",
              [
                "+",
                [
                  "mx"
                ],
                135
              ],
              90
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đầu"
          ],
          0
        ],
        [
          [
            "set",
            "Đầu",
            [
              "var",
              "Sau"
            ]
          ],
          [
            "set",
            "Tổng",
            [
              "item",
              [
                "var",
                "Đầu"
              ],
              "Cân"
            ]
          ],
          [
            "set",
            "Đạt",
            0
          ]
        ],
        [
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "var",
                  "Đầu"
                ],
                [
                  "var",
                  "Sau"
                ]
              ]
            ],
            [
              [
                "set",
                "Tổng",
                [
                  "+",
                  [
                    "item",
                    [
                      "var",
                      "Đầu"
                    ],
                    "Cân"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "Sau"
                    ],
                    "Cân"
                  ]
                ]
              ],
              [
                "set",
                "Đạt",
                [
                  "=",
                  [
                    "var",
                    "Tổng"
                  ],
                  6
                ]
              ],
              [
                "set",
                "Đầu",
                0
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đầu",
    "Sau",
    "Tổng",
    "Đạt"
  ],
  "lists": {
    "Cân": [
      2,
      3,
      3,
      4
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "=",
          [
            "item",
            [
              "var",
              "Đầu"
            ],
            "Cân"
          ],
          [
            "item",
            [
              "var",
              "Sau"
            ],
            "Cân"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tổng": 6,
    "Đạt": 1,
    "Đầu": 0
  },
  "hint": "Tổng 7:Thử tất cả đôi khác nhau có tổng 7.",
  "positions": [
    [
      -165,
      -105
    ],
    [
      170,
      -105
    ],
    [
      0,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bốn quả A/B/C/D cân 2/3/3/4 lạng. Chạm một quả rồi quả khác để ghép đúng 6. Hai quả 3 lạng vẫn là hai quả riêng, bấm lại cùng quả không được. Giỏ báo tổng. Sau một đôi, chạm quả mới để bắt đầu đôi tiếp; thử cả A+D và B+C.",
    "call": "Khoanh tất cả đôi vừa đủ không dùng lại một quả trong cùng đôi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -45,
              20
            ],
            "name": "Quả"
          },
          {
            "point": [
              45,
              20
            ],
            "name": "Quả"
          }
        ],
        "expect": {
          "Tổng": 6,
          "Đạt": 1,
          "Đầu": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -135,
              20
            ],
            "name": "Quả"
          },
          {
            "point": [
              135,
              20
            ],
            "name": "Quả"
          }
        ],
        "expect": {
          "Tổng": 6,
          "Đạt": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -45,
              20
            ],
            "name": "Quả"
          },
          {
            "point": [
              -45,
              20
            ],
            "name": "Quả"
          }
        ],
        "expect": {
          "Tổng": 3,
          "Đạt": 0,
          "Đầu": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -135,
              20
            ],
            "name": "Quả"
          },
          {
            "point": [
              -45,
              20
            ],
            "name": "Quả"
          }
        ],
        "expect": {
          "Tổng": 5,
          "Đạt": 0,
          "Đầu": 0
        }
      }
    ]
  }
});
