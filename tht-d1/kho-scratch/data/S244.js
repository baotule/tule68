makeLesson("S244", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "LôA",
        12
      ],
      [
        "set",
        "LôB",
        18
      ],
      [
        "set",
        "Vị",
        1
      ],
      [
        "set",
        "Cỡ",
        1
      ],
      [
        "set",
        "DưA",
        0
      ],
      [
        "set",
        "DưB",
        0
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "GiỏA",
        0
      ],
      [
        "set",
        "GiỏB",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Đổi cỡ giỏ"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "LôA",
        [
          "-",
          28,
          [
            "var",
            "LôA"
          ]
        ]
      ],
      [
        "set",
        "LôB",
        [
          "-",
          42,
          [
            "var",
            "LôB"
          ]
        ]
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "GiỏA",
        0
      ],
      [
        "set",
        "GiỏB",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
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
              "Ứng"
            ]
          ]
        ]
      ],
      [
        "set",
        "Cỡ",
        [
          "item",
          [
            "var",
            "Vị"
          ],
          "Ứng"
        ]
      ],
      [
        "say",
        [
          "join",
          "Cỡ ",
          [
            "var",
            "Cỡ"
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
        "DưA",
        [
          "mod",
          [
            "var",
            "LôA"
          ],
          [
            "var",
            "Cỡ"
          ]
        ]
      ],
      [
        "set",
        "DưB",
        [
          "mod",
          [
            "var",
            "LôB"
          ],
          [
            "var",
            "Cỡ"
          ]
        ]
      ],
      [
        "either",
        [
          "hoặc",
          [
            ">",
            [
              "var",
              "DưA"
            ],
            0
          ],
          [
            ">",
            [
              "var",
              "DưB"
            ],
            0
          ]
        ],
        [
          [
            "say",
            "Không chia hết"
          ]
        ],
        [
          [
            "say",
            "Cỡ hợp lệ"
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
        "send",
        "Thử"
      ]
    ],
    [
      0,
      [
        "receive",
        "Thử"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "length",
          "Ứng"
        ],
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Cỡ",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Ứng"
            ]
          ],
          [
            "set",
            "DưA",
            [
              "mod",
              [
                "var",
                "LôA"
              ],
              [
                "var",
                "Cỡ"
              ]
            ]
          ],
          [
            "set",
            "DưB",
            [
              "mod",
              [
                "var",
                "LôB"
              ],
              [
                "var",
                "Cỡ"
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "+",
                [
                  "var",
                  "DưA"
                ],
                [
                  "var",
                  "DưB"
                ]
              ],
              0
            ],
            [
              [
                "push",
                [
                  "var",
                  "Cỡ"
                ],
                "Dãy"
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Cỡ"
                  ],
                  [
                    "var",
                    "Chọn"
                  ]
                ],
                [
                  [
                    "set",
                    "Chọn",
                    [
                      "var",
                      "Cỡ"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Cỡ",
        [
          "var",
          "Chọn"
        ]
      ],
      [
        "set",
        "DưA",
        0
      ],
      [
        "set",
        "DưB",
        0
      ],
      [
        "set",
        "GiỏA",
        [
          "/",
          [
            "var",
            "LôA"
          ],
          [
            "var",
            "Chọn"
          ]
        ]
      ],
      [
        "set",
        "GiỏB",
        [
          "/",
          [
            "var",
            "LôB"
          ],
          [
            "var",
            "Chọn"
          ]
        ]
      ],
      [
        "send",
        "Chốt"
      ],
      [
        "say",
        [
          "join",
          "Cỡ ",
          [
            "var",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Chốt"
      ],
      [
        "say",
        [
          "join",
          "Cỡ ",
          [
            "var",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chốt"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "LôA",
    "LôB",
    "Cỡ",
    "DưA",
    "DưB",
    "Chọn",
    "GiỏA",
    "GiỏB",
    "Vị",
    "i"
  ],
  "lists": {
    "Dãy": [],
    "Ứng": [
      1,
      2,
      3,
      4,
      6,
      8,
      9,
      12
    ]
  },
  "hiddenVars": [
    "Vị",
    "i"
  ],
  "bugs": [
    {
      "path": [
        5,
        5,
        2,
        4,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Cỡ"
        ],
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "LôA": 12,
    "LôB": 18,
    "Chọn": 6,
    "Cỡ": 6,
    "GiỏA": 2,
    "GiỏB": 3,
    "list": "1,2,3,6",
    "say": "Cỡ 6"
  },
  "hint": "Chọn sai cỡ:Đảo lớn hơn thành nhỏ hơn.",
  "positions": [
    [
      -8,
      -35
    ],
    [
      120,
      -125
    ],
    [
      -110,
      -95
    ],
    [
      170,
      -35
    ],
    [
      -20,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36,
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
    "guide": "Bấm Bạn nhỏ để đổi cặp lô 12–18 hoặc 16–24. Bấm Thẻ số chọn sức chứa 1,2,3,4,6,8,9,12; bấm Giỏ sao để thử cỡ đó, đọc phần dư. Bấm Đồng hồ thử tất cả cỡ và chọn cỡ lớn nhất chia hết cả hai lô. Danh sách lưu cỡ hợp lệ, số giỏ mỗi lô hiện trên bảng.",
    "call": "Chọn cỡ lớn nhất dùng chung hai lô",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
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
            "actor": 3
          }
        ],
        "expect": {
          "LôA": 12,
          "LôB": 18,
          "Chọn": 6,
          "Cỡ": 6,
          "GiỏA": 2,
          "GiỏB": 3,
          "list": "1,2,3,6",
          "say": "Cỡ 6"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "LôA": 16,
          "LôB": 24,
          "Chọn": 8,
          "Cỡ": 8,
          "GiỏA": 2,
          "GiỏB": 3,
          "list": "1,2,4,8",
          "say": "Cỡ 8"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "LôA": 12,
          "LôB": 18,
          "Cỡ": 4,
          "DưA": 0,
          "DưB": 2,
          "Chọn": 0,
          "say": "Không chia hết"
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
          "LôA": 12,
          "LôB": 18,
          "Cỡ": 2,
          "DưA": 0,
          "DưB": 0,
          "Chọn": 0,
          "say": "Cỡ hợp lệ"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      5,
      94,
      150
    ]
  },
  "printCompact": true
});
