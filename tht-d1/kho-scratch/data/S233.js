makeLesson("S233", {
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
        "Nhân",
        0
      ],
      [
        "set",
        "Gốc",
        2
      ],
      [
        "set",
        "Số",
        2
      ],
      [
        "set",
        "Lần",
        0
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "set",
        "Tổng",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -40,
        30
      ],
      [
        "say",
        "Chọn số nhân"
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
            "var",
            "Nhân"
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
                "Nhân"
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
        "Nhân"
      ],
      [
        "repeat",
        8,
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Vòng"
              ],
              0
            ],
            [
              [
                "set",
                "Số",
                [
                  "mod",
                  [
                    "×",
                    [
                      "var",
                      "Số"
                    ],
                    [
                      "var",
                      "Nhân"
                    ]
                  ],
                  10
                ]
              ],
              [
                "add",
                "Lần",
                1
              ],
              [
                "add",
                "Tổng",
                [
                  "var",
                  "Số"
                ]
              ],
              [
                "push",
                [
                  "var",
                  "Số"
                ],
                "Dãy"
              ],
              [
                "dx",
                15
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Số"
                  ],
                  [
                    "var",
                    "Gốc"
                  ]
                ],
                [
                  [
                    "set",
                    "Vòng",
                    [
                      "var",
                      "Lần"
                    ]
                  ]
                ]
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
            "Vòng"
          ],
          0
        ],
        [
          [
            "send",
            "Khoanh"
          ]
        ],
        [
          [
            "say",
            "Chưa quay"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Khoanh"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Khoanh"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khoanh"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Vòng"
        ]
      ],
      [
        "say",
        [
          "join",
          "Lần ",
          [
            "var",
            "Vòng"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        130,
        -50
      ]
    ],
    [
      3,
      [
        "receive",
        "Khoanh"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Nhân",
        3
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Nhân",
        9
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Nhân",
    "Gốc",
    "Số",
    "Lần",
    "Vòng",
    "Tổng",
    "Giờ"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        0,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Gốc",
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số": 2,
    "Lần": 4,
    "Vòng": 4,
    "Tổng": 20,
    "Nhân": 3,
    "Gốc": 2,
    "Giờ": 4,
    "x": 20,
    "y": 30,
    "startX": -40,
    "list": "6,8,4,2",
    "Khóa": 1,
    "say": "Lần 4"
  },
  "hint": "Gốc thành 4:Đổi Gốc từ 2 thành 4.",
  "positions": [
    [
      -40,
      30
    ],
    [
      120,
      85
    ],
    [
      -55,
      -100
    ],
    [
      130,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ để nhân 3, hoặc bấm Đồng hồ để nhân 9, rồi bấm Thẻ số. Nhân 3 thì lần 4 quay lại. Nhân 9 thì lần 2. Chưa chọn thì thẻ nhắc.",
    "call": "Khoanh lúc chữ số cuối quay lại",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Số": 2,
          "Lần": 4,
          "Vòng": 4,
          "Tổng": 20,
          "Nhân": 3,
          "Gốc": 2,
          "Giờ": 4,
          "x": 20,
          "y": 30,
          "startX": -40,
          "list": "6,8,4,2",
          "Khóa": 1,
          "say": "Lần 4"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Số": 2,
          "Lần": 2,
          "Vòng": 2,
          "Tổng": 10,
          "Nhân": 9,
          "Gốc": 2,
          "Giờ": 2,
          "x": -10,
          "y": 30,
          "startX": -40,
          "list": "8,2",
          "Khóa": 1,
          "say": "Lần 2"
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
          "Số": 2,
          "Lần": 0,
          "Vòng": 0,
          "Tổng": 0,
          "Nhân": 0,
          "Gốc": 2,
          "Giờ": 0,
          "x": -40,
          "y": 30,
          "startX": -40,
          "list": "",
          "Khóa": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "printBreak": {
    "2": 2
  },
  "dense": true
});
