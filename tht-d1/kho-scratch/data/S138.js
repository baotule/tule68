makeLesson("S138", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mức",
        2
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Khoảng",
        0
      ],
      [
        "set",
        "Đã rơi",
        0
      ],
      [
        "wipe",
        "Dãy"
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
      ]
    ],
    [
      3,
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
            "Mức",
            [
              "-",
              6,
              [
                "var",
                "Mức"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "Nhịp",
            0
          ],
          [
            "set",
            "Đã rơi",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Cơn"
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
        "flag"
      ],
      [
        "go",
        0,
        75
      ],
      [
        "hide"
      ]
    ],
    [
      2,
      [
        "receive",
        "Cơn"
      ],
      [
        "show"
      ],
      [
        "repeat",
        [
          "+",
          4,
          [
            "var",
            "Mức"
          ]
        ],
        [
          [
            "add",
            "Nhịp",
            1
          ],
          [
            "either",
            [
              "và",
              [
                ">",
                [
                  "var",
                  "Nhịp"
                ],
                2
              ],
              [
                "<",
                [
                  "var",
                  "Nhịp"
                ],
                [
                  "+",
                  3,
                  [
                    "var",
                    "Mức"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Khoảng",
                0.25
              ]
            ],
            [
              [
                "set",
                "Khoảng",
                0.7
              ]
            ]
          ],
          [
            "go",
            0,
            75
          ],
          [
            "wait",
            [
              "var",
              "Khoảng"
            ]
          ],
          [
            "glide",
            0.16,
            0,
            -65
          ],
          [
            "add",
            "Đã rơi",
            1
          ],
          [
            "push",
            [
              "var",
              "Khoảng"
            ],
            "Dãy"
          ],
          [
            "together",
            "Giọt"
          ]
        ]
      ],
      [
        "hide"
      ]
    ],
    [
      1,
      [
        "receive",
        "Giọt"
      ],
      [
        "say",
        [
          "join",
          "Giọt ",
          [
            "var",
            "Đã rơi"
          ]
        ]
      ],
      [
        "effect",
        "brightness",
        35
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "effect",
        "brightness",
        0
      ]
    ]
  ],
  "vars": [
    "Mức",
    "Nhịp",
    "Khoảng",
    "Đã rơi",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        3,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Khoảng",
        0.7
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mức": 4,
    "Nhịp": 8,
    "Đã rơi": 8,
    "Khoảng": 0.7,
    "list": "0.7,0.7,0.25,0.25,0.25,0.25,0.7,0.7",
    "Bận": 0,
    "thirdVisible": 0
  },
  "hint": "Mưa dài:Thêm mức 6 giọt dày và kiểm nhật ký.",
  "positions": [
    [
      -170,
      -125
    ],
    [
      170,
      -125
    ],
    [
      0,
      75
    ],
    [
      125,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    24,
    50,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mây chọn 2 hoặc 4 giọt mưa dày ở giữa cơn. Bấm Cá: 2 giọt cách nhau 0,7 giây, rồi 2/4 giọt cách 0,25 giây, cuối cùng 2 giọt cách 0,7 giây. Nốt nhạc chỉ báo số giọt bằng hình và chữ, không phát âm thanh.",
    "call": "Biểu diễn cơn mưa từ thưa tới dày",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 5.8
          }
        ],
        "expect": {
          "Mức": 4,
          "Nhịp": 8,
          "Đã rơi": 8,
          "Khoảng": 0.7,
          "list": "0.7,0.7,0.25,0.25,0.25,0.25,0.7,0.7",
          "Bận": 0,
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 5.2
          }
        ],
        "expect": {
          "Mức": 2,
          "Nhịp": 6,
          "Đã rơi": 6,
          "list": "0.7,0.7,0.25,0.25,0.7,0.7",
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 5.8
          },
          {
            "waitVar": {
              "Bận": 0
            }
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 5.2
          },
          {
            "waitVar": {
              "Bận": 0
            }
          }
        ],
        "expect": {
          "Mức": 2,
          "Đã rơi": 6,
          "list": "0.7,0.7,0.25,0.25,0.7,0.7",
          "Bận": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      139,
      100
    ]
  },
  "varPositions": {
    "Mức": [
      155,
      6
    ],
    "Nhịp": [
      155,
      34
    ],
    "Khoảng": [
      290,
      6
    ],
    "Đã rơi": [
      290,
      34
    ]
  }
});
