makeLesson("S495", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        ""
      ],
      [
        "set",
        "Kế",
        ""
      ],
      [
        "set",
        "Lời",
        "Trống"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Nhật"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Xin",
        "A"
      ],
      [
        "send",
        "Xin"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Xin",
        "B"
      ],
      [
        "send",
        "Xin"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Xin",
        "C"
      ],
      [
        "send",
        "Xin"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xin"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Giữ"
          ],
          ""
        ],
        [
          [
            "set",
            "Giữ",
            [
              "var",
              "Xin"
            ]
          ],
          [
            "push",
            [
              "join",
              "Giao ",
              [
                "var",
                "Giữ"
              ]
            ],
            "Nhật"
          ],
          [
            "set",
            "Lời",
            "Đã giao"
          ]
        ],
        [
          [
            "either",
            [
              "hoặc",
              [
                "=",
                [
                  "var",
                  "Xin"
                ],
                [
                  "var",
                  "Giữ"
                ]
              ],
              [
                "contains",
                [
                  "var",
                  "Xin"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "set",
                "Lời",
                "Đã đăng ký"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Xin"
                ],
                "Dãy"
              ],
              [
                "set",
                "Lời",
                "Chờ"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Cập nhật"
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
          "not",
          [
            "=",
            [
              "var",
              "Giữ"
            ],
            ""
          ]
        ],
        [
          [
            "push",
            [
              "join",
              "Trả ",
              [
                "var",
                "Giữ"
              ]
            ],
            "Nhật"
          ],
          [
            "either",
            [
              ">",
              [
                "length",
                "Dãy"
              ],
              0
            ],
            [
              [
                "set",
                "Giữ",
                [
                  "item",
                  1,
                  "Dãy"
                ]
              ],
              [
                "del",
                1,
                "Dãy"
              ],
              [
                "push",
                [
                  "join",
                  "Giao ",
                  [
                    "var",
                    "Giữ"
                  ]
                ],
                "Nhật"
              ],
              [
                "set",
                "Lời",
                "Đã giao"
              ]
            ],
            [
              [
                "set",
                "Giữ",
                ""
              ],
              [
                "set",
                "Lời",
                "Trống"
              ]
            ]
          ],
          [
            "send",
            "Cập nhật"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Cập nhật"
      ],
      [
        "either",
        [
          ">",
          [
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "set",
            "Kế",
            [
              "item",
              1,
              "Dãy"
            ]
          ]
        ],
        [
          [
            "set",
            "Kế",
            ""
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giữ",
    "Xin",
    "Kế",
    "Lời",
    "i"
  ],
  "lists": {
    "Dãy": [],
    "Nhật": []
  },
  "hiddenVars": [
    "Xin",
    "i"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Giữ",
        [
          "item",
          2,
          "Dãy"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giữ": "C",
    "Kế": "B",
    "list": "B",
    "Lời": "Đã giao"
  },
  "hint": "Hai bản:Thêm danh sách người đang giữ.",
  "positions": [
    [
      -180,
      -125
    ],
    [
      180,
      -125
    ],
    [
      -130,
      30
    ],
    [
      0,
      30
    ],
    [
      130,
      30
    ],
    [
      0,
      -100
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Một bản sách, ba bạn A/B/C. Bấm thẻ tên để yêu cầu; nếu trống giao ngay, nếu đang có người giữ thì xếp hàng. Không xếp trùng hoặc mượn lần hai khi đang giữ. Bấm TRẢ để trả bản hiện tại, tự giao người đứng đầu. Kế luôn là người đầu hàng hoặc trống.",
    "call": "Sổ cuối ngày hiện người giữ và người chờ kế",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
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
            "actor": 5
          }
        ],
        "expect": {
          "Giữ": "C",
          "Kế": "B",
          "list": "B",
          "Lời": "Đã giao"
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
            "actor": 2
          },
          {
            "actor": 5
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Giữ": "",
          "Kế": "",
          "list": "",
          "Lời": "Trống"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giữ": "C",
          "Kế": "A",
          "list": "A,B",
          "Lời": "Chờ"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      116,
      90
    ],
    "Nhật": [
      345,
      6,
      130,
      95
    ]
  },
  "varPositions": {
    "Giữ": [
      135,
      6
    ],
    "Kế": [
      235,
      6
    ],
    "Lời": [
      135,
      34
    ]
  },
  "printCompact": true
});
