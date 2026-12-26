makeLesson("S379", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "go",
            [
              "mx"
            ],
            -100
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Giỏ",
        0
      ],
      [
        "set",
        "Nước",
        0
      ],
      [
        "go",
        80,
        130
      ],
      [
        "until",
        [
          "hoặc",
          [
            ">",
            [
              "var",
              "Giỏ"
            ],
            2
          ],
          [
            ">",
            [
              "var",
              "Nước"
            ],
            1
          ]
        ],
        [
          [
            "go",
            [
              "-",
              0,
              [
                "pos"
              ]
            ],
            130
          ],
          [
            "glide",
            1.2,
            [
              "pos"
            ],
            -100
          ],
          [
            "either",
            [
              "<",
              [
                "distance",
                "Giỏ sao"
              ],
              25
            ],
            [
              [
                "add",
                "Giỏ",
                1
              ]
            ],
            [
              [
                "add",
                "Nước",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Giỏ"
          ],
          2
        ],
        [
          [
            "say",
            "Qua màn"
          ]
        ],
        [
          [
            "say",
            "Ngập"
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
        "loop",
        [
          [
            "go",
            40,
            [
              "+",
              -80,
              [
                "×",
                [
                  "var",
                  "Nước"
                ],
                40
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Giỏ",
    "Nước"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        5,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "distance",
          "Giỏ sao"
        ],
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giỏ": 3,
    "Nước": 0,
    "say": "Qua màn",
    "otherY": -80
  },
  "hint": "Vùng hứng quá nhỏ:Đổi khoảng cách 25 thành 5.",
  "positions": [
    [
      -30,
      -100
    ],
    [
      40,
      -80
    ],
    [
      80,
      130
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    50,
    36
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
    "guide": "Ngọc tự rơi luân phiên hai phía. Di chuyển con trỏ để đưa giỏ ngay dưới Ngọc khi chạm đáy; hứng được cộng 1, bỏ lỡ làm nước dâng. Hứng đủ 3 trước khi bỏ lỡ 2 thì qua màn; nếu nước lên vạch thì ngập. Cờ xanh chơi lại.",
    "call": "Qua màn khi giỏ đủ trước lúc ngập",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              -70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 1
            }
          },
          {
            "mouse": [
              70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 2
            }
          },
          {
            "mouse": [
              -70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 3
            }
          }
        ],
        "expect": {
          "Giỏ": 3,
          "Nước": 0,
          "say": "Qua màn",
          "otherY": -80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              0,
              -100
            ]
          },
          {
            "waitVar": {
              "Nước": 1
            }
          },
          {
            "mouse": [
              70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 1
            }
          },
          {
            "mouse": [
              -70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 2
            }
          },
          {
            "mouse": [
              70,
              -100
            ]
          },
          {
            "waitVar": {
              "Giỏ": 3
            }
          }
        ],
        "expect": {
          "Giỏ": 3,
          "Nước": 1,
          "say": "Qua màn",
          "otherY": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              0,
              -100
            ]
          },
          {
            "waitVar": {
              "Nước": 2
            }
          }
        ],
        "expect": {
          "Giỏ": 0,
          "Nước": 2,
          "say": "Ngập",
          "otherY": 0
        }
      }
    ]
  }
});
