makeLesson("S046", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Giờ đi",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Trễ",
        0
      ],
      [
        "set",
        "Phút/chặng",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Phút",
        1
      ],
      [
        "wipe",
        "Dãy"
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
            "Phút",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Phút"
                ],
                4
              ]
            ]
          ],
          [
            "set",
            "Giờ đi",
            [
              "item",
              [
                "var",
                "Phút"
              ],
              "Giờ"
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
            "Chuyến"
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
      0,
      [
        "receive",
        "Chuyến"
      ],
      [
        "go",
        -170,
        -60
      ],
      [
        "set",
        "Đến",
        [
          "var",
          "Giờ đi"
        ]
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
        "send",
        "Trạm"
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "Trễ",
            [
              "-",
              [
                "var",
                "Đến"
              ],
              [
                "×",
                10,
                [
                  "var",
                  "i"
                ]
              ]
            ]
          ],
          [
            "set",
            "Phút/chặng",
            10
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Trễ"
              ],
              0
            ],
            [
              [
                "set",
                "Phút/chặng",
                [
                  "-",
                  10,
                  [
                    "var",
                    "Trễ"
                  ]
                ]
              ],
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Phút/chặng"
                  ],
                  8
                ],
                [
                  [
                    "set",
                    "Phút/chặng",
                    8
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "glide",
            [
              "/",
              [
                "var",
                "Phút/chặng"
              ],
              10
            ],
            [
              "+",
              -165,
              [
                "×",
                [
                  "var",
                  "i"
                ],
                110
              ]
            ],
            -60
          ],
          [
            "add",
            "Đến",
            [
              "var",
              "Phút/chặng"
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "i"
                    ],
                    ": "
                  ],
                  [
                    "var",
                    "Đến"
                  ]
                ],
                " / "
              ],
              [
                "-",
                [
                  "var",
                  "Đến"
                ],
                [
                  "×",
                  10,
                  [
                    "var",
                    "i"
                  ]
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "send",
            "Trạm"
          ]
        ]
      ],
      [
        "set",
        "Trễ",
        [
          "-",
          [
            "var",
            "Đến"
          ],
          30
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Trễ"
          ],
          0
        ],
        [
          [
            "say",
            [
              "join",
              "Sớm ",
              [
                "math",
                "abs",
                [
                  "var",
                  "Trễ"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "say",
            [
              "join",
              "Trễ ",
              [
                "var",
                "Trễ"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Trạm"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "i"
          ],
          1
        ],
        [
          [
            "effect",
            "brightness",
            30
          ]
        ],
        [
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Trạm"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "i"
          ],
          2
        ],
        [
          [
            "effect",
            "brightness",
            30
          ]
        ],
        [
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Trạm"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "i"
          ],
          3
        ],
        [
          [
            "effect",
            "brightness",
            30
          ]
        ],
        [
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ đi",
    "Đến",
    "Trễ",
    "Phút/chặng",
    "i",
    "Bận",
    "Phút"
  ],
  "lists": {
    "Dãy": [],
    "Giờ": [
      0,
      3,
      7,
      -2
    ]
  },
  "hiddenVars": [
    "i",
    "Bận",
    "Phút"
  ],
  "bugs": [
    {
      "path": [
        3,
        7,
        2,
        2,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Phút/chặng",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ đi": 3,
    "Đến": 30,
    "Trễ": 0,
    "x": 165,
    "list": "1: 11 / 1,2: 20 / 0,3: 30 / 0"
  },
  "hint": "Khảo sát:Đổi mức bù tối đa thành một phút rồi so bốn lịch.",
  "positions": [
    [
      -170,
      -60
    ],
    [
      0,
      105
    ],
    [
      -55,
      10
    ],
    [
      55,
      10
    ],
    [
      165,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    35,
    55,
    55,
    55
  ],
  "layers": [
    5,
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Lịch đến ba trạm là phút 10,20,30. Bấm Đồng hồ đổi giờ rời bến 0,3,7 hoặc -2 (sớm 2 phút). Bấm Xe bắt đầu: mỗi chặng bình thường 10 phút; nếu muộn được bù tối đa 2 phút/chặng. Xe đi nhanh/chậm thật, ghi từng phút đến / số phút lệch lịch và báo sớm/muộn; không chồng chuyến.",
    "call": "In bảng đến sớm và muộn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Giờ đi": 3,
          "Đến": 30,
          "Trễ": 0,
          "x": 165,
          "list": "1: 11 / 1,2: 20 / 0,3: 30 / 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Giờ đi": 0,
          "Đến": 30,
          "Trễ": 0,
          "list": "1: 10 / 0,2: 20 / 0,3: 30 / 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Giờ đi": 7,
          "Đến": 31,
          "Trễ": 1,
          "list": "1: 15 / 5,2: 23 / 3,3: 31 / 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Giờ đi": -2,
          "Đến": 28,
          "Trễ": -2,
          "list": "1: 8 / -2,2: 18 / -2,3: 28 / -2",
          "say": "Sớm 2"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      300,
      10,
      174,
      114
    ]
  },
  "printCompact": true
});
