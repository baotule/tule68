makeLesson("S048", {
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
            "send",
            "Mới"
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
            "send",
            "Mới"
          ]
        ]
      ]
    ],
    [
      0,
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
        -185,
        -65
      ],
      [
        "set",
        "Đang ở",
        0
      ],
      [
        "set",
        "Đã ghé",
        0
      ],
      [
        "set",
        "Bỏ sót",
        3
      ],
      [
        "set",
        "Đích",
        "Chờ"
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
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            "not",
            [
              "=",
              [
                "var",
                "Đích"
              ],
              "Ra bờ"
            ]
          ]
        ],
        [
          [
            "set",
            "Chọn",
            [
              "+",
              2,
              [
                "round",
                [
                  "/",
                  [
                    "mx"
                  ],
                  120
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "var",
                  "Chọn"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "set",
                "Bận",
                1
              ],
              [
                "send",
                "Nhảy"
              ],
              [
                "set",
                "Bận",
                0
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
        "Nhảy"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Đang ở"
          ],
          0
        ],
        [
          [
            "up"
          ],
          [
            "go",
            [
              "-",
              [
                "item",
                [
                  "var",
                  "Đang ở"
                ],
                "XX"
              ],
              23
            ],
            10
          ],
          [
            "penColor",
            "#2f657b"
          ],
          [
            "width",
            34
          ],
          [
            "down"
          ],
          [
            "dx",
            46
          ],
          [
            "up"
          ],
          [
            "go",
            [
              "item",
              [
                "var",
                "Đang ở"
              ],
              "XX"
            ],
            10
          ]
        ]
      ],
      [
        "glide",
        0.4,
        [
          "item",
          [
            "var",
            "Chọn"
          ],
          "XX"
        ],
        10
      ],
      [
        "set",
        "Đang ở",
        [
          "var",
          "Chọn"
        ]
      ],
      [
        "push",
        [
          "var",
          "Chọn"
        ],
        "Dãy"
      ],
      [
        "add",
        "Đã ghé",
        1
      ],
      [
        "set",
        "Bỏ sót",
        [
          "-",
          3,
          [
            "var",
            "Đã ghé"
          ]
        ]
      ],
      [
        "set",
        "Đích",
        "Ở ao"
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
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            "not",
            [
              "=",
              [
                "var",
                "Đích"
              ],
              "Ra bờ"
            ]
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "send",
            "Ra"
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
        "Ra"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đã ghé"
          ],
          3
        ],
        [
          [
            "glide",
            0.4,
            180,
            65
          ],
          [
            "set",
            "Đích",
            "Ra bờ"
          ],
          [
            "say",
            "Đủ ba lá!"
          ]
        ],
        [
          [
            "set",
            "Đích",
            "Thiếu"
          ],
          [
            "say",
            [
              "join",
              "Thiếu ",
              [
                "var",
                "Bỏ sót"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Đang ở",
    "Đã ghé",
    "Bỏ sót",
    "Bận",
    "Đích"
  ],
  "lists": {
    "Dãy": [],
    "XX": [
      -120,
      0,
      120
    ]
  },
  "hiddenVars": [
    "Bận",
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Đã ghé"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã ghé": 3,
    "Bỏ sót": 0,
    "Đích": "Ra bờ",
    "list": "2,1,3",
    "lines": 2,
    "penLength": 92,
    "x": 180,
    "y": 65,
    "say": "Đủ ba lá!"
  },
  "hint": "Bốn lá:Thêm lá và số yêu cầu.",
  "positions": [
    [
      -185,
      -65
    ],
    [
      185,
      -125
    ],
    [
      0,
      10
    ],
    [
      180,
      65
    ],
    [
      0,
      -135
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    25,
    100,
    85,
    100
  ],
  "layers": [
    5,
    4,
    1,
    2,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm một trong ba lá trên bảng sen A/B/C. Ếch nhảy đến lá chưa ghé; khi rời lá trước vẽ dấu xanh sẫm nghĩa là lá chìm, không thể ghé lại. Bấm Bến để thử lên bờ: phải đủ cả 3 lá, thiếu thì báo số bỏ sót và vẫn ở ao. Cá hoặc Xóa mở lượt mới.",
    "call": "Đếm số lá bỏ sót tại bến",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "point": [
              -120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "point": [
              120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "actor": 3
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Đã ghé": 3,
          "Bỏ sót": 0,
          "Đích": "Ra bờ",
          "list": "2,1,3",
          "lines": 2,
          "penLength": 92,
          "x": 180,
          "y": 65,
          "say": "Đủ ba lá!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "point": [
              120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "point": [
              -120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Đã ghé": 2,
          "Bỏ sót": 1,
          "Đích": "Thiếu",
          "list": "1,3",
          "lines": 1,
          "x": 120,
          "say": "Thiếu 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Đã ghé": 0,
          "Bỏ sót": 3,
          "Đích": "Thiếu",
          "list": "",
          "lines": 0,
          "x": -185
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              10
            ],
            "name": "Bảng sen"
          },
          {
            "delay": 0.7
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Đã ghé": 0,
          "Bỏ sót": 3,
          "list": "",
          "lines": 0,
          "x": -185
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      115,
      92
    ]
  },
  "varPositions": {
    "Đang ở": [
      140,
      6
    ],
    "Đã ghé": [
      140,
      34
    ],
    "Bỏ sót": [
      260,
      34
    ],
    "Đích": [
      260,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
