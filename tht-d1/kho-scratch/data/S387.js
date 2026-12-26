makeLesson("S387", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Mở",
        1
      ],
      [
        "set",
        "Ngọc",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Chọn nhánh"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Hang"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Hang"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "Nhánh",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Nhánh"
              ],
              1
            ],
            [
              [
                "add",
                "Ngọc",
                1
              ],
              [
                "set",
                "Mở",
                0
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Mở"
                  ],
                  1
                ],
                [
                  [
                    "add",
                    "Giờ",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "set",
        "Điểm",
        [
          "+",
          [
            "×",
            [
              "var",
              "Giờ"
            ],
            3
          ],
          [
            "var",
            "Ngọc"
          ]
        ]
      ],
      [
        "send",
        "Chốt"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chốt"
      ],
      [
        "go",
        [
          "-",
          40,
          [
            "×",
            [
              "var",
              "Mở"
            ],
            80
          ]
        ],
        40
      ]
    ],
    [
      2,
      [
        "flag"
      ]
    ],
    [
      3,
      [
        "receive",
        "Chốt"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Điểm"
        ]
      ],
      [
        "say",
        [
          "join",
          "Điểm ",
          [
            "var",
            "Điểm"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "push",
        2,
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "push",
        1,
        "Dãy"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -120,
        40
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Mở",
    "Ngọc",
    "Giờ",
    "Điểm",
    "i",
    "Nhánh",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Nhánh"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        2,
        1,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Mở",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mở": 0,
    "Ngọc": 1,
    "Giờ": 1,
    "Điểm": 4,
    "Số": 4,
    "Khóa": 1,
    "list": "2,1,2,2",
    "say": "Điểm 4",
    "x": -40,
    "startX": -40,
    "other": 40
  },
  "hint": "Cửa không đóng:Đổi đặt Mở thành 0 sang thành 1.",
  "positions": [
    [
      -40,
      10
    ],
    [
      -120,
      40
    ],
    [
      100,
      -15
    ],
    [
      140,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    90,
    30,
    30
  ],
  "layers": [
    4,
    1,
    3,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số để đi nhánh thời gian, bấm Ngọc để lấy ngọc và đóng cửa, rồi bấm Ếch. Một lần thẻ rồi ngọc thì điểm 4. Bốn lần thẻ thì điểm 12. Bấm Ếch khi chưa chọn thì được nhắc.",
    "call": "Cuối hang quy đổi thời gian dư thành điểm",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mở": 0,
          "Ngọc": 1,
          "Giờ": 1,
          "Điểm": 4,
          "Số": 4,
          "Khóa": 1,
          "list": "2,1,2,2",
          "say": "Điểm 4",
          "x": -40,
          "startX": -40,
          "other": 40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mở": 1,
          "Ngọc": 0,
          "Giờ": 4,
          "Điểm": 12,
          "Số": 12,
          "Khóa": 1,
          "list": "2,2,2,2",
          "say": "Điểm 12",
          "x": -40,
          "startX": -40,
          "other": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mở": 1,
          "Ngọc": 0,
          "Giờ": 0,
          "Điểm": 0,
          "Số": 0,
          "Khóa": 0,
          "list": "",
          "say": "Chưa chọn",
          "x": -40,
          "startX": -40,
          "other": -120
        }
      }
    ]
  },
  "varPositions": {
    "Mở": [
      6,
      6
    ],
    "Ngọc": [
      115,
      6
    ],
    "Giờ": [
      225,
      6
    ],
    "Điểm": [
      6,
      34
    ],
    "Số": [
      115,
      34
    ]
  }
});
