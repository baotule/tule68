makeLesson("S432", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        1
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        0,
        -50
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        2
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        3
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        4
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      0,
      [
        "receive",
        "Chọn"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          [
            "var",
            "Bước"
          ]
        ],
        [
          [
            "push",
            [
              "item",
              [
                "var",
                "Chọn"
              ],
              "Mẫu"
            ],
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Bước"
              ],
              4
            ],
            [
              [
                "set",
                "Bước",
                1
              ],
              [
                "glide",
                0.3,
                -135,
                0
              ],
              [
                "say",
                "Về lá đẻ trứng"
              ]
            ],
            [
              [
                "add",
                "Bước",
                1
              ],
              [
                "go",
                0,
                -50
              ],
              [
                "say",
                [
                  "item",
                  [
                    "var",
                    "Chọn"
                  ],
                  "Mẫu"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Sai",
            1
          ],
          [
            "say",
            "Chưa đúng thứ tự"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bước",
    "Chọn",
    "Sai"
  ],
  "lists": {
    "Dãy": [],
    "Mẫu": [
      "Trứng",
      "Sâu",
      "Nhộng",
      "Bướm"
    ]
  },
  "hiddenVars": [
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 1,
    "Sai": 0,
    "list": "Trứng,Sâu,Nhộng,Bướm",
    "x": -135,
    "say": "Về lá đẻ trứng"
  },
  "hint": "Sửa vòng:Thêm danh sách đếm số vòng.",
  "positions": [
    [
      0,
      -50
    ],
    [
      -180,
      -125
    ],
    [
      -135,
      65
    ],
    [
      -45,
      65
    ],
    [
      45,
      65
    ],
    [
      135,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    25,
    100,
    100,
    100,
    100
  ],
  "layers": [
    4,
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
    "guide": "Bấm bốn hình đúng thứ tự vòng đời: trứng → sâu → nhộng → bướm. Bước sai không tiến và tăng Sai. Sau bướm, bấm trứng để bắt đầu vòng mới; bướm bay về lá và hiện vòng đời mới.",
    "call": "Bướm quay về đẻ trứng trên lá",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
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
            "delay": 0.6
          }
        ],
        "expect": {
          "Bước": 1,
          "Sai": 0,
          "list": "Trứng,Sâu,Nhộng,Bướm",
          "x": -135,
          "say": "Về lá đẻ trứng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Bước": 2,
          "Sai": 2,
          "list": "Trứng",
          "x": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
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
            "delay": 0.6
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Bước": 2,
          "Sai": 0,
          "list": "Trứng,Sâu,Nhộng,Bướm,Trứng",
          "x": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      340,
      188,
      135,
      145
    ]
  },
  "printCompact": true
});
