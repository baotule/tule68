makeLesson("S294", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Hẹn",
        23
      ],
      [
        "set",
        "Rộng",
        4
      ],
      [
        "set",
        "Lúc",
        20
      ],
      [
        "set",
        "Vị",
        1
      ],
      [
        "set",
        "VịH",
        1
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Trong",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Chọn giờ"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "VịH",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "VịH"
            ],
            [
              "length",
              "Hẹn"
            ]
          ]
        ]
      ],
      [
        "set",
        "Hẹn",
        [
          "item",
          [
            "var",
            "VịH"
          ],
          "Hẹn"
        ]
      ],
      [
        "send",
        "Đặt lại"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Vị",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Vị"
            ],
            [
              "length",
              "Giờ"
            ]
          ]
        ]
      ],
      [
        "set",
        "Lúc",
        [
          "item",
          [
            "var",
            "Vị"
          ],
          "Giờ"
        ]
      ],
      [
        "send",
        "Đặt lại"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đặt lại"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Chờ",
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Rộng"
        ],
        [
          [
            "push",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Hẹn"
                ],
                [
                  "var",
                  "i"
                ]
              ],
              24
            ],
            "Dãy"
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
        "D",
        [
          "mod",
          [
            "-",
            [
              "var",
              "Lúc"
            ],
            [
              "var",
              "Hẹn"
            ]
          ],
          24
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "D"
          ],
          [
            "var",
            "Rộng"
          ]
        ],
        [
          [
            "set",
            "Trong",
            1
          ],
          [
            "set",
            "Chờ",
            0
          ]
        ],
        [
          [
            "set",
            "Trong",
            0
          ],
          [
            "set",
            "Chờ",
            [
              "mod",
              [
                "-",
                [
                  "var",
                  "Hẹn"
                ],
                [
                  "var",
                  "Lúc"
                ]
              ],
              24
            ]
          ]
        ]
      ],
      [
        "set",
        "Giờ",
        [
          "item",
          [
            "length",
            "Dãy"
          ],
          "Dãy"
        ]
      ],
      [
        "say",
        [
          "join",
          "Còn ",
          [
            "var",
            "Chờ"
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
            "Bấm đồng hồ"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Trong"
              ],
              1
            ],
            [
              [
                "set",
                "Mở",
                1
              ],
              [
                "send",
                "Mở"
              ],
              [
                "say",
                "Mở cửa"
              ]
            ],
            [
              [
                "set",
                "Mở",
                0
              ],
              [
                "send",
                "Đóng"
              ],
              [
                "say",
                [
                  "join",
                  "Chờ ",
                  [
                    "var",
                    "Chờ"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Mở"
      ],
      [
        "go",
        170,
        25
      ]
    ],
    [
      4,
      [
        "receive",
        "Đóng"
      ],
      [
        "go",
        20,
        25
      ]
    ],
    [
      4,
      [
        "receive",
        "Đặt lại"
      ],
      [
        "go",
        20,
        25
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        20,
        25
      ]
    ]
  ],
  "vars": [
    "Hẹn",
    "Rộng",
    "Lúc",
    "Mở",
    "Chờ",
    "Giờ",
    "Vị",
    "VịH",
    "D",
    "Trong",
    "i"
  ],
  "lists": {
    "Dãy": [],
    "Hẹn": [
      23,
      0,
      22
    ],
    "Giờ": [
      20,
      0,
      3,
      23
    ]
  },
  "hiddenVars": [
    "Vị",
    "VịH",
    "D",
    "i",
    "Trong"
  ],
  "bugs": [
    {
      "path": [
        4,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "D",
        [
          "-",
          [
            "var",
            "Lúc"
          ],
          [
            "var",
            "Hẹn"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Hẹn": 23,
    "Lúc": 20,
    "Trong": 0,
    "Chờ": 3,
    "Mở": 0,
    "fifthX": 20,
    "Giờ": 2,
    "list": "23,0,1,2",
    "say": "Chờ 3"
  },
  "hint": "Quên modulo:Chỉ trừ Lúc cho Hẹn.",
  "positions": [
    [
      -10,
      -55
    ],
    [
      140,
      -35
    ],
    [
      -110,
      -90
    ],
    [
      120,
      -125
    ],
    [
      20,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    28,
    40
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
    "guide": "Bấm Thẻ số để chọn giờ hẹn 23, 0 hoặc 22. Bấm Bạn nhỏ để chọn giờ hiện tại 20, 0, 3 hoặc 23. Bấm Đồng hồ để tính bốn giờ được mở, kể cả qua nửa đêm. Bấm Ổ khóa để thử cửa tại giờ đã chọn. Chờ = 0 nếu đang trong khoảng, nếu ngoài khoảng thì số giờ đến hẹn tiếp theo.",
    "call": "Đồng hồ đếm tới lần mở kế",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hẹn": 23,
          "Lúc": 20,
          "Trong": 0,
          "Chờ": 3,
          "Mở": 0,
          "fifthX": 20,
          "Giờ": 2,
          "list": "23,0,1,2",
          "say": "Chờ 3"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hẹn": 23,
          "Lúc": 0,
          "Trong": 1,
          "Chờ": 0,
          "Mở": 1,
          "fifthX": 170,
          "Giờ": 2,
          "list": "23,0,1,2",
          "say": "Mở cửa"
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
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hẹn": 23,
          "Lúc": 3,
          "Trong": 0,
          "Chờ": 20,
          "Mở": 0,
          "fifthX": 20,
          "Giờ": 2,
          "list": "23,0,1,2",
          "say": "Chờ 20"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hẹn": 0,
          "Lúc": 0,
          "Trong": 1,
          "Chờ": 0,
          "Mở": 1,
          "fifthX": 170,
          "Giờ": 3,
          "list": "0,1,2,3",
          "say": "Mở cửa"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      300,
      5,
      95,
      145
    ]
  },
  "printCompact": true
});
