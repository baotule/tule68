makeLesson("S291", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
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
            "send",
            "Mới"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "set",
        "Vòi",
        1
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Tổng",
        3
      ],
      [
        "wipe",
        "Mức"
      ],
      [
        "push",
        0,
        "Mức"
      ],
      [
        "push",
        2,
        "Mức"
      ],
      [
        "push",
        1,
        "Mức"
      ],
      [
        "wipe",
        "Dãy"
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
            "Chọn",
            1
          ]
        ]
      ]
    ],
    [
      4,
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
            "Chọn",
            2
          ]
        ]
      ]
    ],
    [
      5,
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
            "Chọn",
            3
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
            "Tưới"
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
        "Tưới"
      ],
      [
        "set",
        "Vòi",
        [
          "var",
          "Chọn"
        ]
      ],
      [
        "until",
        [
          "hoặc",
          [
            ">",
            [
              "var",
              "Tổng"
            ],
            15
          ],
          [
            "và",
            [
              ">",
              [
                "item",
                1,
                "Mức"
              ],
              3
            ],
            [
              "và",
              [
                ">",
                [
                  "item",
                  2,
                  "Mức"
                ],
                3
              ],
              [
                ">",
                [
                  "item",
                  3,
                  "Mức"
                ],
                3
              ]
            ]
          ]
        ],
        [
          [
            "go",
            [
              "item",
              [
                "var",
                "Vòi"
              ],
              "XX"
            ],
            75
          ],
          [
            "glide",
            0.18,
            [
              "item",
              [
                "var",
                "Vòi"
              ],
              "XX"
            ],
            25
          ],
          [
            "replace",
            [
              "var",
              "Vòi"
            ],
            [
              "+",
              [
                "item",
                [
                  "var",
                  "Vòi"
                ],
                "Mức"
              ],
              1
            ],
            "Mức"
          ],
          [
            "add",
            "Tổng",
            1
          ],
          [
            "push",
            [
              "var",
              "Vòi"
            ],
            "Dãy"
          ],
          [
            "set",
            "Khô",
            1
          ],
          [
            "set",
            "i",
            2
          ],
          [
            "repeat",
            2,
            [
              [
                "if",
                [
                  "<",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Mức"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "Khô"
                    ],
                    "Mức"
                  ]
                ],
                [
                  [
                    "set",
                    "Khô",
                    [
                      "var",
                      "i"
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
            "Vòi",
            [
              "var",
              "Khô"
            ]
          ]
        ]
      ],
      [
        "go",
        0,
        75
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tổng"
          ],
          12
        ],
        [
          [
            "say",
            "Đủ ẩm"
          ]
        ],
        [
          [
            "say",
            "Kiểm lại luống"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Vòi",
    "i",
    "Khô",
    "Mức",
    "Tổng",
    "Bận"
  ],
  "lists": {
    "Mức": [
      0,
      2,
      1
    ],
    "Dãy": [],
    "XX": [
      -125,
      0,
      125
    ]
  },
  "hiddenVars": [
    "i",
    "Khô",
    "Mức",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        7,
        3,
        2,
        7,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "item",
          [
            "var",
            "i"
          ],
          "Mức"
        ],
        [
          "item",
          [
            "var",
            "Khô"
          ],
          "Mức"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chọn": 2,
    "Tổng": 12,
    "Bận": 0,
    "list": "2,1,1,3,1,3,1,2,3",
    "thirdX": 0,
    "thirdY": 75,
    "say": "Đủ ẩm"
  },
  "hint": "Luống thứ tư:Thêm mức ban đầu và mở vòng tìm min.",
  "positions": [
    [
      -175,
      -125
    ],
    [
      175,
      -125
    ],
    [
      0,
      75
    ],
    [
      -125,
      -20
    ],
    [
      0,
      -20
    ],
    [
      125,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    55,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba luống A/B/C bắt đầu với mức nước 0/2/1. Chạm thẻ chọn luống tưới đầu, bấm Ong. Mỗi lần tưới tăng 1; sau đó chuyển vòi tới luống khô nhất (nếu bằng nhau chọn từ trái). Dừng khi cả ba đạt ít nhất 4. Mầm cây đặt lại.",
    "call": "Đất các luống cùng đạt mức tối thiểu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Chọn": 2,
          "Tổng": 12,
          "Bận": 0,
          "list": "2,1,1,3,1,3,1,2,3",
          "thirdX": 0,
          "thirdY": 75,
          "say": "Đủ ẩm"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Chọn": 1,
          "Tổng": 12,
          "list": "1,1,3,1,2,3,1,2,3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 5
          },
          {
            "actor": 1
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Chọn": 3,
          "Tổng": 12,
          "list": "3,1,1,1,2,3,1,2,3"
        }
      }
    ]
  },
  "visibleLists": {
    "Mức": [
      6,
      6,
      110,
      110
    ],
    "Dãy": [
      330,
      6,
      140,
      105
    ]
  },
  "varPositions": {
    "Chọn": [
      135,
      6
    ],
    "Vòi": [
      135,
      34
    ],
    "Tổng": [
      135,
      62
    ]
  },
  "printCompact": true
});
