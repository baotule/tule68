makeLesson("S081", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Túi",
        1
      ],
      [
        "set",
        "Bến",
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
      ],
      [
        "wear",
        "Một"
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
            "Túi",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Túi"
                ],
                3
              ]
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
            "Đi"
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
      1,
      [
        "receive",
        "Đi"
      ],
      [
        "go",
        -165,
        -30
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        [
          "item",
          [
            "var",
            "Túi"
          ],
          "Vật"
        ],
        "Dãy"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Túi"
          ],
          1
        ],
        [
          [
            "glide",
            0.6,
            -60,
            -30
          ],
          [
            "set",
            "Bến",
            "Tìm đường"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Túi"
              ],
              2
            ],
            [
              [
                "glide",
                0.8,
                45,
                -30
              ],
              [
                "set",
                "Bến",
                "Nghỉ"
              ]
            ],
            [
              [
                "glide",
                1.1,
                145,
                -30
              ],
              [
                "set",
                "Bến",
                "Đích"
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Bến"
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -165,
        -30
      ]
    ]
  ],
  "vars": [
    "Túi",
    "Bến",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "Vật": [
      "Nước",
      "Bản đồ",
      "Cả hai"
    ]
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        5,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Túi"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Túi": 1,
    "Bến": "Tìm đường",
    "other": -60,
    "list": "Nước"
  },
  "hint": "Hành lý mới:Thêm áo mưa và một bến tương ứng.",
  "positions": [
    [
      -165,
      -115
    ],
    [
      -165,
      -30
    ],
    [
      145,
      -120
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    28,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Trạm đổi hành lý Nước, Bản đồ hoặc Cả hai. Bấm Bạn nhỏ xuất phát. Thiếu bản đồ xe dừng bến tìm đường; thiếu nước dừng bến nghỉ; có cả hai tới đích. Nhật ký ghi vật đã mang.",
    "call": "Nhật ký chuyến đầu ghi vật đã dùng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.6
          }
        ],
        "expect": {
          "Túi": 1,
          "Bến": "Tìm đường",
          "other": -60,
          "list": "Nước"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 1.7
          }
        ],
        "expect": {
          "Túi": 2,
          "Bến": "Nghỉ",
          "other": 45,
          "list": "Bản đồ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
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
            "delay": 2
          }
        ],
        "expect": {
          "Túi": 3,
          "Bến": "Đích",
          "other": 145,
          "list": "Cả hai"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.6
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 1.7
          }
        ],
        "expect": {
          "Túi": 2,
          "Bến": "Nghỉ",
          "list": "Bản đồ"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      150,
      100
    ]
  },
  "varPositions": {
    "Túi": [
      165,
      6
    ],
    "Bến": [
      165,
      34
    ]
  }
});
