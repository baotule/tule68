makeLesson("S442", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Mẫu",
        1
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
        "nextCostume"
      ],
      [
        "set",
        "Mẫu",
        [
          "costume",
          "number"
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "wipe",
        "Điểm"
      ],
      [
        "wipe",
        "Mức"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            [
              "item",
              [
                "+",
                [
                  "×",
                  3,
                  [
                    "-",
                    [
                      "var",
                      "Mẫu"
                    ],
                    1
                  ]
                ],
                [
                  "var",
                  "i"
                ]
              ],
              "Mẫu điểm"
            ],
            "Điểm"
          ],
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Điểm"
                ],
                "Mức"
              ]
            ],
            [
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Điểm"
                ],
                "Mức"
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
        "Vàng",
        0
      ],
      [
        "set",
        "Bạc",
        0
      ],
      [
        "set",
        "Đồng",
        0
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "Hạng",
            1
          ],
          [
            "set",
            "j",
            1
          ],
          [
            "repeat",
            [
              "length",
              "Mức"
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "item",
                    [
                      "var",
                      "j"
                    ],
                    "Mức"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Điểm"
                  ]
                ],
                [
                  [
                    "add",
                    "Hạng",
                    1
                  ]
                ]
              ],
              [
                "add",
                "j",
                1
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Hạng"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Hạng"
              ],
              1
            ],
            [
              [
                "add",
                "Vàng",
                1
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Hạng"
                  ],
                  2
                ],
                [
                  [
                    "add",
                    "Bạc",
                    1
                  ]
                ],
                [
                  [
                    "add",
                    "Đồng",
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
        "send",
        "Xếp"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xếp"
      ],
      [
        "go",
        [
          "+",
          -120,
          [
            "×",
            120,
            [
              "-",
              [
                "item",
                1,
                "Dãy"
              ],
              1
            ]
          ]
        ],
        30
      ]
    ],
    [
      1,
      [
        "receive",
        "Xếp"
      ],
      [
        "go",
        [
          "+",
          -120,
          [
            "×",
            120,
            [
              "-",
              [
                "item",
                2,
                "Dãy"
              ],
              1
            ]
          ]
        ],
        -35
      ]
    ],
    [
      2,
      [
        "receive",
        "Xếp"
      ],
      [
        "go",
        [
          "+",
          -120,
          [
            "×",
            120,
            [
              "-",
              [
                "item",
                3,
                "Dãy"
              ],
              1
            ]
          ]
        ],
        -95
      ]
    ]
  ],
  "vars": [
    "Mẫu",
    "i",
    "j",
    "Hạng",
    "Vàng",
    "Bạc",
    "Đồng"
  ],
  "lists": {
    "Dãy": [],
    "Điểm": [
      8,
      8,
      6
    ],
    "Mức": [],
    "Mẫu điểm": [
      8,
      8,
      6,
      9,
      7,
      7,
      6,
      8,
      7
    ]
  },
  "hiddenVars": [
    "i",
    "j",
    "Hạng"
  ],
  "bugs": [
    {
      "path": [
        2,
        6,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "=",
          1,
          1
        ],
        [
          [
            "push",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Điểm"
            ],
            "Mức"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mẫu": 1,
    "Vàng": 2,
    "Bạc": 1,
    "Đồng": 0,
    "list": "1,1,2",
    "x": -120,
    "other": -120,
    "thirdX": 0
  },
  "hint": "Bốn bạn:Thêm một điểm và kiểm tất cả hạng.",
  "positions": [
    [
      -135,
      -15
    ],
    [
      0,
      -15
    ],
    [
      135,
      -15
    ],
    [
      -150,
      -150
    ],
    [
      150,
      -150
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    23,
    23,
    85,
    85
  ],
  "layers": [
    4,
    4,
    4,
    5,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm thẻ Mẫu chọn 3 kết quả A 8/8/6, B 9/7/7 hoặc C 6/8/7. Bấm thẻ Xếp. Tạo danh sách điểm khác nhau, mỗi hạng = 1 + số mức điểm lớn hơn. Ba bạn cùng điểm đứng cùng cột (khác y), đếm huy hiệu vàng/bạc/đồng.",
    "call": "Hiện số huy hiệu từng loại cần chuẩn bị",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Mẫu": 1,
          "Vàng": 2,
          "Bạc": 1,
          "Đồng": 0,
          "list": "1,1,2",
          "x": -120,
          "other": -120,
          "thirdX": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Mẫu": 2,
          "Vàng": 1,
          "Bạc": 2,
          "Đồng": 0,
          "list": "1,2,2",
          "x": -120,
          "other": 0,
          "thirdX": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Mẫu": 3,
          "Vàng": 1,
          "Bạc": 1,
          "Đồng": 1,
          "list": "3,1,2",
          "x": 120,
          "other": -120,
          "thirdX": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Điểm": [
      6,
      6,
      108,
      112
    ],
    "Dãy": [
      365,
      6,
      109,
      112
    ]
  },
  "varPositions": {
    "Mẫu": [
      135,
      6
    ],
    "Vàng": [
      135,
      34
    ],
    "Bạc": [
      245,
      34
    ],
    "Đồng": [
      135,
      62
    ]
  },
  "printCompact": true
});
