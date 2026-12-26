makeLesson("S135", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Xa",
        1
      ],
      [
        "set",
        "Trễ",
        0
      ],
      [
        "set",
        "Mức",
        0
      ],
      [
        "set",
        "Đáp",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Mốc"
      ],
      [
        "send",
        "Chờ"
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
            "Xa",
            [
              "+",
              [
                "mod",
                [
                  "var",
                  "Xa"
                ],
                3
              ],
              1
            ]
          ],
          [
            "send",
            "Mốc"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Mốc"
      ],
      [
        "x",
        [
          "-",
          [
            "×",
            [
              "var",
              "Xa"
            ],
            60
          ],
          120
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
            "set",
            "Đáp",
            0
          ],
          [
            "set",
            "Trễ",
            0
          ],
          [
            "set",
            "Mức",
            0
          ],
          [
            "send",
            "Chờ"
          ],
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Tín hiệu gốc"
          ],
          [
            "send",
            "Đếm"
          ],
          [
            "send",
            "Vọng"
          ],
          [
            "wear",
            "Một"
          ],
          [
            "say",
            ""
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
      1,
      [
        "receive",
        "Chờ"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      3,
      [
        "receive",
        "Đếm"
      ],
      [
        "repeat",
        [
          "var",
          "Xa"
        ],
        [
          [
            "wait",
            0.5
          ],
          [
            "add",
            "Trễ",
            0.5
          ],
          [
            "say",
            [
              "join",
              "Trễ ",
              [
                "var",
                "Trễ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Vọng"
      ],
      [
        "set",
        "Mức",
        [
          "-",
          100,
          [
            "×",
            [
              "var",
              "Xa"
            ],
            25
          ]
        ]
      ],
      [
        "set",
        "Đáp",
        1
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        [
          "join",
          "Đáp mức ",
          [
            "var",
            "Mức"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Xa",
    "Trễ",
    "Mức",
    "Đáp",
    "Bận",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        6,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Mức",
        100
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Xa": 1,
    "Trễ": 0.5,
    "Mức": 75,
    "Đáp": 1,
    "fifthX": -60
  },
  "hint": "Đổi tỉ lệ:Thử giảm 20 mỗi mức xa.",
  "positions": [
    [
      -135,
      -50
    ],
    [
      125,
      -50
    ],
    [
      -60,
      85
    ],
    [
      65,
      85
    ],
    [
      0,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    38,
    32,
    23,
    23,
    42
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số chọn xa 1,2,3; Mốc vàng dịch tới vị trí tương ứng. Bấm Nốt nhạc phát tín hiệu hình, Cú đáp sau Xa×0,5 giây, mức đáp nhỏ đi khi xa. Đồng hồ ghi các nửa giây đang chờ. Không cần loa.",
    "call": "Hiện độ trễ của tiếng vọng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.2
          }
        ],
        "expect": {
          "Xa": 1,
          "Trễ": 0.5,
          "Mức": 75,
          "Đáp": 1,
          "fifthX": -60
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
            "delay": 1.6
          }
        ],
        "expect": {
          "Xa": 2,
          "Trễ": 1,
          "Mức": 50,
          "Đáp": 1,
          "fifthX": 0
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
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Xa": 3,
          "Đáp": 0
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
          },
          {
            "delay": 2.1
          }
        ],
        "expect": {
          "Xa": 3,
          "Trễ": 1.5,
          "Mức": 25,
          "Đáp": 1,
          "fifthX": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Xa": 3,
          "Mức": 0,
          "Đáp": 0,
          "otherWear": 1
        }
      }
    ]
  },
  "printCompact": true
});
