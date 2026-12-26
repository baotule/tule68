makeLesson("S144", {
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
        "Số",
        1
      ],
      [
        "set",
        "Sáng",
        0
      ],
      [
        "set",
        "Gõ",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Biển",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Bè"
      ],
      [
        "wipe",
        "Bạn"
      ],
      [
        "say",
        "Điền hàng"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Số",
        [
          "-",
          3,
          [
            "var",
            "Số"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Hàng ",
          [
            "var",
            "Số"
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
        "either",
        [
          "=",
          [
            "var",
            "Số"
          ],
          1
        ],
        [
          [
            "if",
            [
              "<",
              [
                "length",
                "Bè"
              ],
              4
            ],
            [
              [
                "push",
                1,
                "Bè"
              ]
            ]
          ]
        ],
        [
          [
            "if",
            [
              "<",
              [
                "length",
                "Bạn"
              ],
              4
            ],
            [
              [
                "push",
                1,
                "Bạn"
              ]
            ]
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
        "either",
        [
          "=",
          [
            "var",
            "Số"
          ],
          1
        ],
        [
          [
            "if",
            [
              "<",
              [
                "length",
                "Bè"
              ],
              4
            ],
            [
              [
                "push",
                0,
                "Bè"
              ]
            ]
          ]
        ],
        [
          [
            "if",
            [
              "<",
              [
                "length",
                "Bạn"
              ],
              4
            ],
            [
              [
                "push",
                0,
                "Bạn"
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
            "either",
            [
              "=",
              [
                "+",
                [
                  "length",
                  "Bè"
                ],
                [
                  "length",
                  "Bạn"
                ]
              ],
              8
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "tempo",
                108
              ],
              [
                "send",
                "Phối"
              ]
            ],
            [
              [
                "say",
                "Điền đủ 8 ô"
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
        "Phối"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "Ô",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Bè"
            ]
          ],
          [
            "set",
            "Kia",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Bạn"
            ]
          ],
          [
            "set",
            "Tổng",
            [
              "+",
              [
                "var",
                "Ô"
              ],
              [
                "var",
                "Kia"
              ]
            ]
          ],
          [
            "add",
            "Gõ",
            [
              "var",
              "Tổng"
            ]
          ],
          [
            "send",
            "Nhịp"
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Tổng"
              ],
              1
            ],
            [
              [
                "push",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ],
              [
                "add",
                "Sáng",
                1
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
        "Giờ",
        [
          "var",
          "Gõ"
        ]
      ],
      [
        "set",
        "Biển",
        [
          "var",
          "Sáng"
        ]
      ],
      [
        "say",
        [
          "join",
          "Sáng ",
          [
            "var",
            "Sáng"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Nhịp"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Ô"
          ],
          1
        ],
        [
          [
            "note",
            62,
            0.25
          ]
        ],
        [
          [
            "rest",
            0.25
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Nhịp"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Kia"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "note",
            74,
            0.25
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "rest",
            0.25
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Số",
    "i",
    "Ô",
    "Kia",
    "Tổng",
    "Sáng",
    "Gõ",
    "Giờ",
    "Biển"
  ],
  "lists": {
    "Dãy": [],
    "Bè": [],
    "Bạn": []
  },
  "hiddenVars": [
    "Khóa",
    "Số",
    "i",
    "Ô",
    "Kia",
    "Tổng",
    "Giờ",
    "Biển"
  ],
  "bugs": [
    {
      "path": [
        5,
        3,
        2,
        5,
        1
      ],
      "kind": "variable",
      "wrong": [
        ">",
        [
          "var",
          "Tổng"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Số": 2,
    "Sáng": 1,
    "Gõ": 4,
    "Giờ": 4,
    "Biển": 1,
    "notes": 4,
    "tempo": 108,
    "list": "1",
    "say": "Sáng 1"
  },
  "hint": "Đòi ba bè:Đổi ngưỡng 1 thành 2.",
  "positions": [
    [
      100,
      75
    ],
    [
      170,
      20
    ],
    [
      -125,
      -90
    ],
    [
      140,
      -90
    ],
    [
      25,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36,
    60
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
    "guide": "Bấm Thẻ số chọn hàng 1 hoặc 2. Bấm Trống để điền 1 (gõ), Đồng hồ để điền 0 (nghỉ), mỗi hàng đủ bốn ô. Chuyển hàng và điền tiếp. Bấm Bạn nhỏ phát từng ô cùng đồng hồ; ô hai hàng cùng gõ có số thứ tự trong Dãy. Cờ xanh thử mẫu khác.",
    "call": "Bảng sáng những ô có nhiều bè",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 4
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
          "Khóa": 1,
          "Số": 2,
          "Sáng": 1,
          "Gõ": 4,
          "Giờ": 4,
          "Biển": 1,
          "notes": 4,
          "tempo": 108,
          "list": "1",
          "say": "Sáng 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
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
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Số": 2,
          "Sáng": 0,
          "Gõ": 4,
          "Giờ": 4,
          "Biển": 0,
          "notes": 4,
          "tempo": 108,
          "list": "",
          "say": "Sáng 0"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Số": 1,
          "Sáng": 0,
          "Gõ": 0,
          "notes": 0,
          "list": "",
          "say": "Điền đủ 8 ô"
        }
      }
    ]
  },
  "visibleLists": {
    "Bè": [
      6,
      5,
      86,
      148
    ],
    "Bạn": [
      100,
      5,
      86,
      148
    ],
    "Dãy": [
      194,
      5,
      86,
      148
    ]
  },
  "printCompact": true,
  "music": true
});
