makeLesson("S344", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ngăn",
        1
      ],
      [
        "set",
        "Chỗ1",
        2
      ],
      [
        "set",
        "Chỗ2",
        2
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Lẫn",
        0
      ],
      [
        "set",
        "Lẫn1",
        0
      ],
      [
        "set",
        "Lẫn2",
        0
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -65,
        -65
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Ngăn",
        [
          "-",
          3,
          [
            "var",
            "Ngăn"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Ngăn"
          ],
          1
        ],
        [
          [
            "go",
            -65,
            -65
          ],
          [
            "wear",
            "Một"
          ]
        ],
        [
          [
            "go",
            65,
            -65
          ],
          [
            "wear",
            "Hai"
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
        "if",
        [
          "=",
          [
            "var",
            "Đang"
          ],
          0
        ],
        [
          [
            "set",
            "Đang",
            1
          ],
          [
            "send",
            "Rơi"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Rơi"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "set",
        "Chỗ1",
        2
      ],
      [
        "set",
        "Chỗ2",
        2
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Lẫn",
        0
      ],
      [
        "set",
        "Lẫn1",
        0
      ],
      [
        "set",
        "Lẫn2",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Sắc",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Màu"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Sắc"
              ],
              1
            ],
            [
              [
                "wear",
                "Một"
              ]
            ],
            [
              [
                "wear",
                "Hai"
              ]
            ]
          ],
          [
            "go",
            0,
            110
          ],
          [
            "glide",
            2,
            0,
            -45
          ],
          [
            "send",
            "Nhận"
          ],
          [
            "wait",
            0.2
          ]
        ]
      ],
      [
        "set",
        "Đang",
        0
      ],
      [
        "send",
        "Xong"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhận"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Ngăn"
          ],
          [
            "var",
            "Sắc"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Ngăn"
              ],
              1
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Chỗ1"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Chỗ1",
                    -1
                  ],
                  [
                    "add",
                    "Đúng",
                    1
                  ]
                ],
                [
                  [
                    "send",
                    "Sai ngăn"
                  ]
                ]
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Chỗ2"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Chỗ2",
                    -1
                  ],
                  [
                    "add",
                    "Đúng",
                    1
                  ]
                ],
                [
                  [
                    "send",
                    "Sai ngăn"
                  ]
                ]
              ]
            ]
          ]
        ],
        [
          [
            "send",
            "Sai ngăn"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Sai ngăn"
      ],
      [
        "add",
        "Lẫn",
        1
      ],
      [
        "push",
        [
          "var",
          "i"
        ],
        "Dãy"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Ngăn"
          ],
          1
        ],
        [
          [
            "add",
            "Lẫn1",
            1
          ]
        ],
        [
          [
            "add",
            "Lẫn2",
            1
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Xong"
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Lẫn"
        ]
      ],
      [
        "say",
        [
          "join",
          "Lẫn ",
          [
            "var",
            "Lẫn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngăn",
    "i",
    "Sắc",
    "Chỗ1",
    "Chỗ2",
    "Đúng",
    "Lẫn",
    "Lẫn1",
    "Lẫn2",
    "Đang",
    "Biển"
  ],
  "lists": {
    "Màu": [
      1,
      1,
      2,
      2,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Đang",
    "Biển"
  ],
  "bugs": [
    {
      "path": [
        3,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chỗ1",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngăn": 1,
    "i": 5,
    "Chỗ1": 0,
    "Chỗ2": 0,
    "Đúng": 4,
    "Lẫn": 1,
    "Lẫn1": 1,
    "Lẫn2": 0,
    "Biển": 1,
    "list": "5",
    "say": "Lẫn 1"
  },
  "hint": "Giảm sức chứa:Đổi 2 thành 1.",
  "positions": [
    [
      -65,
      -65
    ],
    [
      -72,
      60
    ],
    [
      140,
      -90
    ],
    [
      170,
      48
    ],
    [
      0,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    28,
    48
  ],
  "layers": [
    5,
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để bắt đầu năm quả rơi từng lượt. Màu 1/2 hiện trên bảng và Quả đổi dáng. Bấm Giỏ sao để xoay ngăn 1 hoặc 2 vào vị trí nhận; mỗi ngăn chỉ còn hai chỗ. Khi quả xuống đáy, chỉ ngăn đúng màu còn chỗ mới nhận. Dãy ghi lượt sai hoặc thừa; Lẫn1/Lẫn2 ghi riêng từng ngăn.",
    "call": "Hiện quả lẫn trong từng ngăn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "waitVar": {
              "i": 3
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "i": 5
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Ngăn": 1,
          "i": 5,
          "Chỗ1": 0,
          "Chỗ2": 0,
          "Đúng": 4,
          "Lẫn": 1,
          "Lẫn1": 1,
          "Lẫn2": 0,
          "Biển": 1,
          "list": "5",
          "say": "Lẫn 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Ngăn": 1,
          "i": 5,
          "Chỗ1": 0,
          "Chỗ2": 2,
          "Đúng": 2,
          "Lẫn": 3,
          "Lẫn1": 3,
          "Lẫn2": 0,
          "Biển": 3,
          "list": "3,4,5",
          "say": "Lẫn 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "waitVar": {
              "Đang": 0
            }
          }
        ],
        "expect": {
          "Ngăn": 2,
          "i": 5,
          "Chỗ1": 2,
          "Chỗ2": 0,
          "Đúng": 2,
          "Lẫn": 3,
          "Lẫn1": 0,
          "Lẫn2": 3,
          "Biển": 3,
          "list": "1,2,5",
          "say": "Lẫn 3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      262,
      5,
      100,
      178
    ]
  },
  "printCompact": true
});
