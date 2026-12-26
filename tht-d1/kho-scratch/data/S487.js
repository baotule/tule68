makeLesson("S487", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mượn",
        1
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "either",
        [
          "=",
          [
            "costume",
            "number"
          ],
          1
        ],
        [
          [
            "set",
            "Mượn",
            1
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "costume",
                "number"
              ],
              2
            ],
            [
              [
                "set",
                "Mượn",
                4
              ]
            ],
            [
              [
                "set",
                "Mượn",
                5
              ]
            ]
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
        "set",
        "Ngày",
        [
          "var",
          "Mượn"
        ]
      ],
      [
        "set",
        "Đếm",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "until",
        [
          "=",
          [
            "var",
            "Đếm"
          ],
          3
        ],
        [
          [
            "add",
            "Ngày",
            1
          ],
          [
            "either",
            [
              "<",
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Ngày"
                  ],
                  1
                ],
                7
              ],
              5
            ],
            [
              [
                "add",
                "Đếm",
                1
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Ngày"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "send",
            "Lật"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Trả ngày ",
          [
            "var",
            "Ngày"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Lật"
      ],
      [
        "say",
        [
          "join",
          "Ngày ",
          [
            "var",
            "Ngày"
          ]
        ]
      ],
      [
        "wait",
        0.15
      ]
    ]
  ],
  "vars": [
    "Mượn",
    "Ngày",
    "Đếm"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        5,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "mod",
          [
            "-",
            [
              "var",
              "Ngày"
            ],
            1
          ],
          7
        ],
        7
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mượn": 4,
    "Ngày": 9,
    "Đếm": 3,
    "list": "6,7",
    "say": "Trả ngày 9"
  },
  "hint": "Hạn năm ngày:Thử đếm đủ 5 ngày mở.",
  "positions": [
    [
      -145,
      -95
    ],
    [
      145,
      -65
    ],
    [
      0,
      -80
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    30,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ngày 1 là thứ Hai, ngày 6–7 thư viện đóng; cứ 7 ngày lặp lại. Chọn ngày mượn 1,4,5 bằng Sách. Bấm Cú: không tính ngày mượn, tăng từng ngày, chỉ đếm ngày mở. Khi đủ 3 ngày mở thì dừng. Danh sách Dãy ghi những ngày đóng đã bỏ qua.",
    "call": "Hiện ngày phải trả cùng các ngày đã bỏ qua",
    "alt": 4,
    "gestures": [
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
            "delay": 1.5
          }
        ],
        "expect": {
          "Mượn": 4,
          "Ngày": 9,
          "Đếm": 3,
          "list": "6,7",
          "say": "Trả ngày 9"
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
            "delay": 1.5
          }
        ],
        "expect": {
          "Mượn": 5,
          "Ngày": 10,
          "Đếm": 3,
          "list": "6,7",
          "say": "Trả ngày 10"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.1
          }
        ],
        "expect": {
          "Mượn": 1,
          "Ngày": 4,
          "Đếm": 3,
          "list": "",
          "say": "Trả ngày 4"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      145,
      115
    ]
  },
  "varPositions": {
    "Mượn": [
      180,
      6
    ],
    "Ngày": [
      180,
      34
    ],
    "Đếm": [
      320,
      6
    ]
  }
});
