makeLesson("S049", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -146,
        -70
      ],
      [
        "set",
        "Gió1",
        0
      ],
      [
        "set",
        "Gió2",
        0
      ],
      [
        "set",
        "Gió3",
        0
      ],
      [
        "set",
        "Đà",
        24
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "set",
        "Dừng",
        0
      ],
      [
        "set",
        "Bận",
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
            "Gió1",
            [
              "-",
              [
                "mod",
                [
                  "+",
                  [
                    "var",
                    "Gió1"
                  ],
                  4
                ],
                6
              ],
              2
            ]
          ],
          [
            "nextCostume"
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
            "Gió2",
            [
              "-",
              [
                "mod",
                [
                  "+",
                  [
                    "var",
                    "Gió2"
                  ],
                  4
                ],
                6
              ],
              2
            ]
          ],
          [
            "nextCostume"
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
            "Gió3",
            [
              "-",
              [
                "mod",
                [
                  "+",
                  [
                    "var",
                    "Gió3"
                  ],
                  4
                ],
                6
              ],
              2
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
            "send",
            "Nảy"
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
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      5,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Nảy"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -146,
        -70
      ],
      [
        "set",
        "Đà",
        24
      ],
      [
        "set",
        "Nhịp",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        3,
        [
          [
            "add",
            "Nhịp",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Nhịp"
              ],
              1
            ],
            [
              [
                "set",
                "Gió",
                [
                  "var",
                  "Gió1"
                ]
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Nhịp"
                  ],
                  2
                ],
                [
                  [
                    "set",
                    "Gió",
                    [
                      "var",
                      "Gió2"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Gió",
                    [
                      "var",
                      "Gió3"
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "Đà",
            [
              "var",
              "Gió"
            ]
          ],
          [
            "set",
            "Cao",
            [
              "item",
              [
                "var",
                "Nhịp"
              ],
              "Cao"
            ]
          ],
          [
            "glide",
            0.28,
            [
              "+",
              [
                "pos"
              ],
              [
                "var",
                "Đà"
              ]
            ],
            [
              "+",
              -70,
              [
                "var",
                "Cao"
              ]
            ]
          ],
          [
            "glide",
            0.28,
            [
              "+",
              [
                "pos"
              ],
              [
                "var",
                "Đà"
              ]
            ],
            -70
          ],
          [
            "push",
            [
              "pos"
            ],
            "Dãy"
          ],
          [
            "width",
            4
          ],
          [
            "penColor",
            "#d59435"
          ],
          [
            "down"
          ],
          [
            "dy",
            -8
          ],
          [
            "up"
          ],
          [
            "dy",
            8
          ],
          [
            "set",
            "Đà",
            [
              "round",
              [
                "/",
                [
                  "var",
                  "Đà"
                ],
                2
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Dừng",
        [
          "pos"
        ]
      ],
      [
        "say",
        [
          "join",
          "Dừng ",
          [
            "var",
            "Dừng"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Gió1",
    "Gió2",
    "Gió3",
    "Đà",
    "Nhịp",
    "Gió",
    "Cao",
    "Bận",
    "Dừng"
  ],
  "lists": {
    "Dãy": [],
    "Cao": [
      60,
      40,
      20
    ]
  },
  "hiddenVars": [
    "Bận",
    "Gió",
    "Cao"
  ],
  "bugs": [
    {
      "path": [
        9,
        8,
        2,
        13
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đà",
        [
          "var",
          "Đà"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gió1": 2,
    "Gió2": 2,
    "Gió3": 2,
    "Nhịp": 3,
    "Dừng": -44,
    "thirdX": -44,
    "thirdY": -70,
    "list": "-94,-64,-44",
    "lines": 3,
    "penLength": 24
  },
  "hint": "Gió đổi:Thử chỉ gió chặng 2.",
  "positions": [
    [
      -180,
      -130
    ],
    [
      180,
      -130
    ],
    [
      -146,
      -70
    ],
    [
      -120,
      45
    ],
    [
      0,
      45
    ],
    [
      120,
      45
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
    5,
    2,
    2,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba thẻ gió chọn −2/0/+2 cho từng lần nảy. Bấm Bạn nhỏ thả bóng từ x=-146, đà đầu 24. Mỗi chặng cộng gió vào đà; bóng lướt lên theo độ cao 60,40,20 rồi xuống đất, mỗi nửa chặng dịch Đà bước. Chạm đất ghi x, vẽ dấu, giảm đà còn một nửa (làm tròn); sau 3 chặng dừng. Cờ xanh đặt lại ba gió và vị trí. Chờ hết lượt mới đổi gió.",
    "call": "Đánh dấu các lần nảy và chỗ dừng",
    "alt": 4,
    "gestures": [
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
            "actor": 5
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Gió1": 2,
          "Gió2": 2,
          "Gió3": 2,
          "Nhịp": 3,
          "Dừng": -44,
          "thirdX": -44,
          "thirdY": -70,
          "list": "-94,-64,-44",
          "lines": 3,
          "penLength": 24
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Gió1": 0,
          "Gió2": 0,
          "Gió3": 0,
          "Dừng": -62,
          "list": "-98,-74,-62",
          "thirdX": -62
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
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 5
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Gió1": -2,
          "Gió2": -2,
          "Gió3": -2,
          "Dừng": -78,
          "list": "-102,-84,-78",
          "thirdX": -78
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      132,
      90
    ]
  },
  "varPositions": {
    "Gió1": [
      160,
      6
    ],
    "Gió2": [
      260,
      6
    ],
    "Gió3": [
      360,
      6
    ],
    "Đà": [
      160,
      34
    ],
    "Nhịp": [
      260,
      34
    ],
    "Dừng": [
      360,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
