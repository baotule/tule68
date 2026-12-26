makeLesson("S437", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Thứ",
        2
      ],
      [
        "set",
        "Dời",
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
            "Thứ",
            [
              "+",
              2,
              [
                "mod",
                [
                  "var",
                  "Thứ"
                ],
                6
              ]
            ]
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
            "Lịch"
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
      2,
      [
        "receive",
        "Lịch"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Ngày",
        [
          "-",
          [
            "var",
            "Thứ"
          ],
          1
        ]
      ],
      [
        "set",
        "Dời",
        0
      ],
      [
        "set",
        "Tuần",
        1
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "Hẹn",
            [
              "var",
              "Ngày"
            ]
          ],
          [
            "if",
            [
              "hoặc",
              [
                "=",
                [
                  "var",
                  "Hẹn"
                ],
                10
              ],
              [
                "=",
                [
                  "var",
                  "Hẹn"
                ],
                26
              ]
            ],
            [
              [
                "add",
                "Hẹn",
                1
              ],
              [
                "add",
                "Dời",
                1
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Hẹn"
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              [
                "join",
                [
                  "join",
                  "Tuần ",
                  [
                    "var",
                    "Tuần"
                  ]
                ],
                ": "
              ],
              [
                "var",
                "Hẹn"
              ]
            ]
          ],
          [
            "wait",
            0.1
          ],
          [
            "add",
            "Ngày",
            7
          ],
          [
            "add",
            "Tuần",
            1
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Dời ",
          [
            "var",
            "Dời"
          ]
        ]
      ],
      [
        "send",
        "Lịch xong"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "effect",
        "brightness",
        -25
      ]
    ],
    [
      3,
      [
        "receive",
        "Lịch xong"
      ],
      [
        "effect",
        "brightness",
        25
      ]
    ]
  ],
  "vars": [
    "Thứ",
    "Ngày",
    "Hẹn",
    "Tuần",
    "Dời",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận",
    "Ngày",
    "Tuần"
  ],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        5
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Ngày",
        8
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Thứ": 4,
    "Dời": 1,
    "list": "3,11,17,24"
  },
  "hint": "Lịch mới:Thêm ngày nghỉ 17 và xem trường hợp thứ tư.",
  "positions": [
    [
      -165,
      -100
    ],
    [
      165,
      -100
    ],
    [
      -12,
      -40
    ],
    [
      0,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    68,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ngày 1 là thứ hai. Chọn thứ hẹn bằng Bạn nhỏ (thứ 2, 4, 6); Đồng hồ lập 4 tuần. Ngày 10 và 26 là ngày nghỉ: nếu trùng, dời một ngày rồi tuần sau vẫn giữ thứ ban đầu. Sách ghi 4 ngày hẹn.",
    "call": "Lịch tô ngày hẹn sau khi dời",
    "alt": 4,
    "gestures": [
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
            "delay": 1.4
          }
        ],
        "expect": {
          "Thứ": 4,
          "Dời": 1,
          "list": "3,11,17,24"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Thứ": 2,
          "Dời": 0,
          "list": "1,8,15,22"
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
            "delay": 1.4
          }
        ],
        "expect": {
          "Thứ": 6,
          "Dời": 1,
          "list": "5,12,19,27"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      10,
      154,
      155
    ]
  },
  "printCompact": true
});
